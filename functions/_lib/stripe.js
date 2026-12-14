/* Stripe pour l'abonnement des coachs accompagnés (aucune bibliothèque : appels REST et signature du webhook).
   Variables du projet Cloudflare Pages (secrets) : STRIPE_KEY (clé secrète ou restreinte), STRIPE_PRICE (identifiant du prix mensuel, price_...),
   STRIPE_WEBHOOK (secret de signature du webhook, whsec_...), STRIPE_PRICE_ATH (facultatif : prix de l'offre athlète ; sinon STRIPE_PRICE). Rien de tout cela n'est dans le code ni dans l'appli. */
export const stripeReady = (env) => !!(env.STRIPE_KEY && env.STRIPE_PRICE);

/* Un webhook est une notification : son état peut être ancien, y compris à timestamp égal. */
export async function subscription(env, id) {
  const response = await fetch('https://api.stripe.com/v1/subscriptions/' + encodeURIComponent(id), {
    headers: { Authorization: 'Bearer ' + env.STRIPE_KEY },
    cache: 'no-store',
    signal: AbortSignal.timeout(10000),
  });
  const value = await response.json().catch(() => null);
  const statuses = ['active', 'trialing', 'past_due', 'unpaid', 'canceled', 'incomplete', 'incomplete_expired', 'paused'];
  if (!response.ok || !value || value.id !== id || !statuses.includes(value.status)) {
    throw new Error('Abonnement Stripe indisponible');
  }
  return value;
}

function form(o, pre, out) {
  out = out || [];
  for (const k of Object.keys(o)) {
    const key = pre ? pre + '[' + k + ']' : k, v = o[k];
    if (v === undefined || v === null) continue;
    if (Array.isArray(v)) v.forEach((x, i) => (x && typeof x === 'object') ? form(x, key + '[' + i + ']', out) : out.push(encodeURIComponent(key + '[' + i + ']') + '=' + encodeURIComponent(x)));
    else if (typeof v === 'object') form(v, key, out);
    else out.push(encodeURIComponent(key) + '=' + encodeURIComponent(v));
  }
  return out;
}
export async function stripePost(env, path, body, idem) {
  const h = { Authorization: 'Bearer ' + env.STRIPE_KEY, 'Content-Type': 'application/x-www-form-urlencoded' };
  if (idem) h['Idempotency-Key'] = idem;
  const r = await fetch('https://api.stripe.com/v1/' + path, { method: 'POST', headers: h, body: form(body).join('&') });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error((j.error && j.error.message) || ('stripe ' + r.status));
  return j;
}
/* Session de paiement de l'abonnement (page hébergée par Stripe). `k` = empreinte de l'accès, rangée dans client_reference_id et dans les métadonnées. */
export function checkout(env, origin, r, k) {
  return stripePost(env, 'checkout/sessions', {
    mode: 'subscription',
    line_items: [{ price: (r.offre === 'athlete' && env.STRIPE_PRICE_ATH) ? env.STRIPE_PRICE_ATH : env.STRIPE_PRICE, quantity: 1 }],
    customer_email: r.mail,
    client_reference_id: k,
    locale: 'fr',
    success_url: origin + '/paiement/',
    cancel_url: origin + '/paiement/?annule=1',
    subscription_data: { metadata: { k } },
    custom_text: { submit: { message: r.offre === 'athlete'
      ? "En payant, vous acceptez les conditions : " + origin + "/cgu-athlete/ . Vous pouvez vous rétracter sous 14 jours ; si vous demandez l'accès immédiat, la période déjà utilisée reste due (article 5)."
      : "En payant, vous acceptez les conditions d'abonnement : " + origin + '/cgu/' } },
  });
}
/* Signature : en-tête « Stripe-Signature: t=...,v1=... », HMAC-SHA256 de « t.corps » avec le secret du webhook, tolérance 5 minutes. */
export async function verify(raw, header, secret) {
  const p = {}; for (const x of String(header || '').split(',')) { const i = x.indexOf('='); if (i > 0) (p[x.slice(0, i)] = p[x.slice(0, i)] || []).push(x.slice(i + 1)); }
  const t = Number((p.t || [])[0]); if (!t || Math.abs(Date.now() / 1000 - t) > 300) return false;
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = new Uint8Array(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(t + '.' + raw)));
  const hex = [...sig].map(x => x.toString(16).padStart(2, '0')).join('');
  return (p.v1 || []).some(v => v.length === hex.length && [...v].reduce((a, c, i) => a | (c.charCodeAt(0) ^ hex.charCodeAt(i)), 0) === 0);
}
