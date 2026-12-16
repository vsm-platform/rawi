// وسيط Claude لراوي: يحفظ مفتاح Claude API سرًّا ولا يظهر في الصفحات.
// النشر:  firebase functions:secrets:set ANTHROPIC_API_KEY   ثم   firebase deploy --only functions
const { onRequest } = require('firebase-functions/v2/https');
const { defineSecret } = require('firebase-functions/params');
const KEY = defineSecret('ANTHROPIC_API_KEY');

async function claude(model, system, user, maxTokens = 600) {
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-api-key': KEY.value(), 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({ model, max_tokens: maxTokens, system, messages: [{ role: 'user', content: user }] })
  });
  if (!r.ok) throw new Error('Claude ' + r.status + ' ' + await r.text());
  const j = await r.json();
  return (j.content || []).map(c => c.text || '').join('');
}
const json = t => { const m = String(t).match(/\{[\s\S]*\}/); return m ? JSON.parse(m[0]) : null; };

exports.rawi = onRequest({ secrets: [KEY], cors: true, region: 'me-central1', maxInstances: 5 }, async (req, res) => {
  try {
    const { task } = req.body || {};
    if (task === 'ask') {
      const { q, lang, kb } = req.body;
      const sys = `You are Rawi (راوي), a warm tourism guide for North Al Sharqiyah, Oman. Answer ONLY from DATA. Never invent places, prices, hours or safety advice. Reply in ${String(lang).slice(0, 20)}, at most 3 short sentences. If DATA lacks the answer: found=false, say politely there is no confirmed information and the request was recorded. Classify unanswered requests k: "x" experience locals could offer, "o" missing business/facility (investment), "s" problem with an existing service. Return JSON only: {"answer":string,"found":boolean,"k":"x"|"o"|"s"|null,"topic":"short Arabic summary, max 8 words"}`;
      const out = json(await claude('claude-haiku-5-5', sys, `DATA: ${JSON.stringify(kb).slice(0, 12000)}\nQuestion: ${String(q).slice(0, 500)}`, 400));
      return res.json(out || { found: false, answer: '…', k: 'o', topic: q });
    }
    if (task === 'translate') {
      const lines = (req.body.lines || []).slice(0, 20).map(x => String(x).slice(0, 400));
      const sys = 'Translate each Omani Arabic line of a local oral story faithfully and warmly. Keep cultural terms (falaj, athar, Suhail) transliterated. Return JSON only: {"lines":[{"en":"","hi":"","ur":"","ml":""}]} with one object per input line, same order.';
      const out = json(await claude('claude-haiku-5-5', sys, JSON.stringify(lines), 2000));
      return res.json(out || { lines: [] });
    }
    if (task === 'basira') {
      const sys = 'أنت «بصيرة»، محلل بيانات لمكتب محافظ شمال الشرقية. أجب بالعربية في 3 إلى 5 جمل قصيرة، من البيانات فقط، بأرقام محددة، واختم بتوصية عملية واحدة. إن لم تكفِ البيانات فقل ذلك.';
      const answer = await claude('claude-sonnet-5-5', sys, `البيانات: ${JSON.stringify(req.body.data).slice(0, 12000)}\nالسؤال: ${String(req.body.q).slice(0, 500)}`, 700);
      return res.json({ answer });
    }
    res.status(400).json({ error: 'unknown task' });
  } catch (e) { console.error(e); res.status(500).json({ error: 'failed' }); }
});
