/* Webhook Stripe (abonnement des coachs accompagnés). POST /api/stripe, signature vérifiée (secret STRIPE_WEBHOOK).
   L'accès (clé KV `sup:a:<empreinte>`) porte `abo` = { cus, sub, st, at, paid } ; l'index `sup:s:<abonnement>` renvoie vers l'empreinte.
   Paiement validé ou renouvelé : niveau complet, accès actif, essai terminé. Impayé (relances de Stripe en cours) : accès maintenu, état « impayé ».
   Abonnement résilié ou abandonné : retour au niveau fiche (accès conservé). L'état est relu dans Stripe,
   jamais déduit de l'ordre des notifications ; un ancien paiement ne réactive pas un abonnement résilié.
   Aucune donnée de carte ne passe par ici ; seuls les identifiants Stripe sont gardés. */
import { verify, subscription } from '../_lib/stripe.js';
const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
const KEY = (h) => 'sup:a:' + h, IDX = (s) => 'sup:s:' + s;
const H64 = /^[a-f0-9]{64}$/;
export async function onRequest({ request, env }) {
  if (request.method !== 'POST') return J({ e: 'methode' }, 405);
  if (!env.BOX || !env.STRIPE_WEBHOOK) return J({ e: 'config' }, 503);
  if (Number(request.headers.get('Content-Length') || 0) > 200000) return J({ e: 'taille' }, 413);
  const raw = await request.text();
  if (!(await verify(raw, request.headers.get('Stripe-Signature'), env.STRIPE_WEBHOOK))) return J({ e: 'signature' }, 400);
  let ev; try { ev = JSON.parse(raw); } catch (e) { return J({ e: 'format' }, 400); }
  const o = ev && ev.data && ev.data.object; if (!o) return J({ ok: 1 });
  const type = ev.type;
  let k = null, sub = null;
  if (type === 'checkout.session.completed') {
    if (o.mode !== 'subscription' || !H64.test(o.client_reference_id || '')) return J({ ok: 1 });
    k = o.client_reference_id; sub = o.subscription;
  } else if (type === 'customer.subscription.updated' || type === 'customer.subscription.deleted') {
    sub = o.id; k = o.metadata && H64.test(o.metadata.k || '') ? o.metadata.k : null;
  } else if (type === 'invoice.paid' || type === 'invoice.payment_failed') {
    sub = o.subscription || (o.parent && o.parent.subscription_details && o.parent.subscription_details.subscription) || null;
  } else return J({ ok: 1 });
  if (typeof sub !== 'string' || !sub) return J({ ok: 1 });
  const idx = await env.BOX.get(IDX(sub));
  if (idx && H64.test(idx)) k = idx;   /* l'index suit le renouvellement du lien ; il prime sur les métadonnées */
  if (!k) return J({ ok: 1 });
  const r = await env.BOX.get(KEY(k), 'json');
  if (!r) return J({ ok: 1 });          /* accès supprimé : rien à mettre à jour (Stripe ne doit pas réessayer) */
  if (!env.STRIPE_KEY) return J({ e: 'config' }, 503);
  let current;
  try {
    if (r.abo && r.abo.sub && r.abo.sub !== sub) {
      // Un événement de l'ancien abonnement ne doit pas toucher son remplaçant.
      if (type !== 'checkout.session.completed') return J({ ok: 1 });
      const previous = await subscription(env, r.abo.sub);
      if (['active', 'trialing', 'past_due'].includes(previous.status)) return J({ ok: 1 });
    }
    current = await subscription(env, sub);
  } catch (e) {
    // Ne rien changer et demander une nouvelle livraison en cas d'échec de la réconciliation.
    return J({ e: 'stripe' }, 502);
  }
  const replacing = r.abo && r.abo.sub && r.abo.sub !== sub;
  if (replacing && current.status !== 'active' && current.status !== 'trialing') return J({ ok: 1 });
  const abo = replacing ? { sub } : Object.assign({ sub }, r.abo || {});
  if (current.customer) abo.cus = typeof current.customer === 'string' ? current.customer : current.customer.id;
  abo.at = abo.at || (current.created ? current.created * 1000 : Date.now());
  abo.st = (current.status === 'active' || current.status === 'trialing') ? 'actif' : (current.status === 'past_due' ? 'impayé' : 'résilié');
  // L'heure du paiement est celle de Stripe ; rejouer l'événement ne la décale pas.
  if (type === 'invoice.paid' && abo.st === 'actif' && Number.isFinite(o.status_transitions?.paid_at)) {
    abo.paid = Math.max(abo.paid || 0, o.status_transitions.paid_at * 1000);
  }
  if (abo.st === 'actif') { r.niveau = 'complet'; r.actif = true; r.essai = null; }
  else if (abo.st === 'résilié') { r.niveau = 'fiche'; }
  r.abo = abo;
  await env.BOX.put(KEY(k), JSON.stringify(r));
  await env.BOX.put(IDX(sub), k);
  return J({ ok: 1 });
}
