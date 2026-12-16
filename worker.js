// وسيط Claude لراوي على Cloudflare Workers
// يحفظ مفتاح Claude سرًّا (متغير سري باسم ANTHROPIC_API_KEY) ولا يقبل إلا طلبات موقع راوي.

const ALLOWED = ['https://vsm-platform.github.io'];   // نطاق الموقع المسموح
const MODEL_FAST = 'claude-haiku-5-5';                // للمحادثة والترجمة
const MODEL_DEEP = 'claude-sonnet-5-5';               // لتحليل بصيرة

function cors(origin) {
  return {
    'Access-Control-Allow-Origin': ALLOWED.includes(origin) ? origin : ALLOWED[0],
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin'
  };
}
const reply = (obj, origin, status = 200) =>
  new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', ...cors(origin) } });

async function claude(env, model, system, user, maxTokens) {
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({ model, max_tokens: maxTokens, system, messages: [{ role: 'user', content: user }] })
  });
  if (!r.ok) throw new Error('Claude ' + r.status + ': ' + (await r.text()).slice(0, 300));
  const j = await r.json();
  return (j.content || []).map(c => c.text || '').join('');
}
const asJSON = t => { const m = String(t).match(/\{[\s\S]*\}/); try { return m ? JSON.parse(m[0]) : null; } catch { return null; } };
const cut = (v, n) => String(v ?? '').slice(0, n);

export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '';
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors(origin) });
    if (req.method !== 'POST') return reply({ ok: true, service: 'rawi' }, origin);
    if (!ALLOWED.includes(origin)) return reply({ error: 'origin not allowed' }, origin, 403);
    if (!env.ANTHROPIC_API_KEY) return reply({ error: 'missing ANTHROPIC_API_KEY' }, origin, 500);

    let body; try { body = await req.json(); } catch { return reply({ error: 'bad json' }, origin, 400); }
    try {
      if (body.task === 'ask') {
        const sys = `You are Rawi (راوي), a warm tourism guide for North Al Sharqiyah, Oman. Answer ONLY from DATA. Never invent places, prices, hours or safety advice. Reply in ${cut(body.lang, 20)}, at most 3 short sentences. If DATA lacks the answer: found=false, say politely there is no confirmed information and that the request was recorded for the governorate and local people. Classify an unanswered request as k: "x" = an experience local people could offer, "o" = a missing business or facility (investment opportunity), "s" = a problem with an existing service (closed, signage, parking, cleanliness). Return JSON only: {"answer":string,"found":boolean,"k":"x"|"o"|"s"|null,"topic":"short Arabic summary of the request, max 8 words"}`;
        const out = asJSON(await claude(env, MODEL_FAST, sys, `DATA: ${cut(JSON.stringify(body.kb), 12000)}\nQuestion: ${cut(body.q, 500)}`, 400));
        return reply(out || { found: false, answer: '…', k: 'o', topic: cut(body.q, 80) }, origin);
      }
      if (body.task === 'translate') {
        const lines = (body.lines || []).slice(0, 20).map(x => cut(x, 400));
        const sys = 'Translate each line of a local Omani oral story faithfully and warmly. Keep cultural terms (falaj, athar, Suhail) transliterated. Return JSON only: {"lines":[{"en":"","hi":"","ur":"","ml":""}]} with exactly one object per input line, in the same order.';
        const out = asJSON(await claude(env, MODEL_FAST, sys, JSON.stringify(lines), 2500));
        return reply(out || { lines: [] }, origin);
      }
      if (body.task === 'basira') {
        const sys = 'أنت «بصيرة»، محلل بيانات لمكتب محافظ شمال الشرقية. أجب بالعربية في 3 إلى 5 جمل قصيرة، من البيانات فقط، بأرقام محددة، واختم بتوصية عملية واحدة. إن لم تكفِ البيانات فقل ذلك.';
        const answer = await claude(env, MODEL_DEEP, sys, `البيانات: ${cut(JSON.stringify(body.data), 12000)}\nالسؤال: ${cut(body.q, 500)}`, 700);
        return reply({ answer }, origin);
      }
      return reply({ error: 'unknown task' }, origin, 400);
    } catch (e) {
      return reply({ error: 'failed', detail: cut(e.message, 300) }, origin, 502);
    }
  }
};
