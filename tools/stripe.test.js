/* Webhooks signés et API Stripe simulée : aucun compte, paiement ou secret réel. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createHmac } = require('node:crypto');
const path = require('node:path');
async function loadModule(file) {
  const fs = require('node:fs');
  const helper = 'data:text/javascript;base64,' + Buffer.from(fs.readFileSync(path.join(path.dirname(file), '../_lib/stripe.js'), 'utf8')).toString('base64');
  const source = fs.readFileSync(file, 'utf8').replace("'../_lib/stripe.js'", JSON.stringify(helper));
  return import('data:text/javascript;base64,' + Buffer.from(source).toString('base64'));
}
const key = 'a'.repeat(64), sub = 'sub_test', secret = 'test-webhook-secret';
const accountKey = 'sup:a:' + key;
async function harness() {
  const { onRequest } = await loadModule(path.join(__dirname, '../functions/api/stripe.js'));
  const values = new Map([[accountKey, JSON.stringify({ niveau: 'fiche', actif: false, essai: 123, abo: { sub, st: 'résilié' } })], ['sup:s:' + sub, key]]);
  const writes = [];
  const BOX = { get: async (k, type) => values.has(k) ? type === 'json' ? JSON.parse(values.get(k)) : values.get(k) : null,
    put: async (k, value) => { writes.push(k); values.set(k, value); } };
  const subscriptions = new Map([[sub, { id: sub, status: 'active', customer: 'cus_test', created: 100 }]]);
  let fail = false, calls = 0;
  const originalFetch = global.fetch;
  global.fetch = async (url, options) => {
    calls++;
    assert.equal(options.headers.Authorization, 'Bearer test-api-key');
    assert.ok(url.startsWith('https://api.stripe.com/v1/subscriptions/'));
    if (fail === 'network') throw new Error('network');
    if (fail) return new Response('{}', { status: 503 });
    const value = subscriptions.get(decodeURIComponent(url.split('/').pop()));
    return new Response(JSON.stringify(value || { error: 'missing' }), { status: value ? 200 : 404 });
  };
  async function call(type, object, { id = 'evt_test', created = 200, signed = true, extraEnv = {} } = {}) {
    const raw = JSON.stringify({ id, created, type, data: { object } });
    const timestamp = Math.floor(Date.now() / 1000);
    const signature = createHmac('sha256', signed ? secret : 'wrong').update(timestamp + '.' + raw).digest('hex');
    return onRequest({ request: new Request('https://app.test/api/stripe', { method: 'POST', headers: {
      'Stripe-Signature': `t=${timestamp},v1=${signature}`,
    }, body: raw }), env: { BOX, STRIPE_WEBHOOK: secret, STRIPE_KEY: 'test-api-key', ...extraEnv } });
  }
  return { call, values, writes, subscriptions, state: () => JSON.parse(values.get(accountKey)),
    fail: value => { fail = value; }, calls: () => calls, close: () => { global.fetch = originalFetch; } };
}
async function using(fn) { const h = await harness(); try { await fn(h); } finally { h.close(); } }
const checkout = () => ({ mode: 'subscription', client_reference_id: key, subscription: sub, customer: 'cus_test' });
const invoice = paid => ({ subscription: sub, status_transitions: { paid_at: paid } });

test('résiliation puis ancien paiement : aucun rétablissement, même à timestamp égal', () => using(async h => {
  h.subscriptions.get(sub).status = 'canceled';
  assert.equal((await h.call('customer.subscription.deleted', { id: sub }, { created: 200 })).status, 200);
  for (const created of [100, 200]) {
    assert.equal((await h.call('invoice.paid', invoice(100), { id: 'evt_old_' + created, created })).status, 200);
    assert.equal(h.state().abo.st, 'résilié'); assert.equal(h.state().niveau, 'fiche');
  }
}));

test('ancien checkout reçu après résiliation : pas d’activation', () => using(async h => {
  h.subscriptions.get(sub).status = 'canceled';
  assert.equal((await h.call('checkout.session.completed', checkout())).status, 200);
  assert.equal(h.state().niveau, 'fiche'); assert.equal(h.state().actif, false);
}));

test('état actuel actif : ancienne résiliation ou ancien impayé sans effet', () => using(async h => {
  for (const type of ['invoice.payment_failed', 'customer.subscription.deleted', 'customer.subscription.updated']) {
    assert.equal((await h.call(type, type.startsWith('invoice') ? invoice(100) : { id: sub, status: 'canceled' })).status, 200);
    assert.equal(h.state().abo.st, 'actif'); assert.equal(h.state().niveau, 'complet'); assert.equal(h.state().actif, true);
    assert.equal(h.state().essai, null);
  }
}));

test('impayé actuel : un ancien paiement ne le masque pas et les droits existants restent', () => using(async h => {
  h.values.set(accountKey, JSON.stringify({ niveau: 'complet', actif: true, abo: { sub, st: 'actif' } }));
  h.subscriptions.get(sub).status = 'past_due';
  await h.call('invoice.paid', invoice(100));
  assert.equal(h.state().abo.st, 'impayé'); assert.equal(h.state().niveau, 'complet');
}));

test('rejeu : état et date du paiement stables, y compris avec le nouveau format invoice', () => using(async h => {
  const object = { parent: { subscription_details: { subscription: sub } }, status_transitions: { paid_at: 150 } };
  await h.call('invoice.paid', object);
  const before = h.values.get(accountKey);
  await h.call('invoice.paid', object);
  assert.equal(h.values.get(accountKey), before);
  await h.call('invoice.paid', invoice(100));
  assert.equal(h.state().abo.paid, 150000);
}));

test('échec Stripe : aucune écriture et nouvelle livraison possible', () => using(async h => {
  const before = [...h.values];
  for (const failure of [true, 'network']) {
    h.fail(failure);
    assert.equal((await h.call('invoice.paid', invoice(150))).status, 502);
    assert.deepEqual([...h.values], before); assert.equal(h.writes.length, 0);
  }
  h.fail(false);
  assert.equal((await h.call('invoice.paid', invoice(150))).status, 200);
  assert.equal(h.state().niveau, 'complet');
}));

test('clé API absente et signature invalide : refus sans écriture ni appel Stripe', () => using(async h => {
  assert.equal((await h.call('invoice.paid', invoice(150), { signed: false })).status, 400);
  assert.equal((await h.call('invoice.paid', invoice(150), { extraEnv: { STRIPE_KEY: '' } })).status, 503);
  assert.equal(h.calls(), 0); assert.equal(h.writes.length, 0);
}));

test('accès renouvelé : l’index de l’abonnement prime sur les anciennes métadonnées', () => using(async h => {
  await h.call('customer.subscription.updated', { id: sub, metadata: { k: 'b'.repeat(64) } });
  assert.equal(h.state().niveau, 'complet');
  assert.equal(h.values.has('sup:a:' + 'b'.repeat(64)), false);
}));

test('abonnement remplacé : les anciens événements ne touchent pas le nouvel accès', () => using(async h => {
  const newer = 'sub_new';
  h.values.set(accountKey, JSON.stringify({ niveau: 'complet', actif: true, abo: { sub: newer, st: 'actif' } }));
  h.subscriptions.set(newer, { id: newer, status: 'active' });
  const before = h.values.get(accountKey);
  await h.call('invoice.paid', invoice(100));
  await h.call('customer.subscription.deleted', { id: sub });
  await h.call('checkout.session.completed', checkout());
  assert.equal(h.values.get(accountKey), before);
}));

test('nouveau checkout : remplace un abonnement sans droits, sans conserver sa date de paiement', () => using(async h => {
  const newer = 'sub_new';
  h.subscriptions.set(newer, { id: newer, status: 'active', customer: 'cus_new' });
  for (const status of ['canceled', 'unpaid', 'incomplete_expired']) {
    h.values.set(accountKey, JSON.stringify({ niveau: 'fiche', actif: true, abo: { sub, st: 'résilié', paid: 123 } }));
    h.subscriptions.get(sub).status = status;
    assert.equal((await h.call('checkout.session.completed', { ...checkout(), subscription: newer })).status, 200);
    assert.equal(h.state().abo.sub, newer); assert.equal(h.state().niveau, 'complet');
    assert.equal(h.state().abo.paid, undefined);
    assert.equal(h.values.get('sup:s:' + newer), key);
  }
}));

test('événement ignoré ou accès supprimé : aucune écriture', () => using(async h => {
  await h.call('unhandled.event', {});
  h.values.delete(accountKey);
  assert.equal((await h.call('invoice.paid', invoice(100))).status, 200);
  assert.equal(h.writes.length, 0); assert.equal(h.calls(), 0);
}));

test('réponse Stripe invalide : aucun droit modifié et nouvelle livraison demandée', () => using(async h => {
  const before = [...h.values];
  for (const value of [
    { id: 'sub_other', status: 'active' },
    { id: sub, status: 'unknown' },
    { id: sub },
  ]) {
    h.subscriptions.set(sub, value);
    assert.equal((await h.call('invoice.paid', invoice(100))).status, 502);
    assert.deepEqual([...h.values], before);
    assert.equal(h.writes.length, 0);
  }
}));

test('statuts actuels : essai actif et états sans droits conservent leur niveau attendu', () => using(async h => {
  for (const status of ['trialing', 'canceled', 'unpaid', 'incomplete', 'incomplete_expired', 'paused']) {
    h.subscriptions.get(sub).status = status;
    assert.equal((await h.call('invoice.paid', invoice(100))).status, 200);
    assert.equal(h.state().niveau, status === 'trialing' ? 'complet' : 'fiche');
    assert.equal(h.state().abo.st, status === 'trialing' ? 'actif' : 'résilié');
  }
}));

test('événement sans identifiant d’abonnement exploitable : ignoré sans appel Stripe', () => using(async h => {
  await h.call('invoice.paid', { subscription: {} });
  await h.call('invoice.paid', {});
  await h.call('checkout.session.completed', { ...checkout(), mode: 'payment' });
  assert.equal(h.calls(), 0);
  assert.equal(h.writes.length, 0);
}));
