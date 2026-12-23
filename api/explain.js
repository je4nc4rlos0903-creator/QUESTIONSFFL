// Vercel Serverless Function: POST /api/explain
// Configure a variável de ambiente GEMINI_API_KEY (ou OPENAI_API_KEY) na Vercel.
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Use POST' });
  }

  try {
    const { stem, options = [], correct_option, user_option } = req.body || {};
    if (!stem) {
      return res.status(400).json({ error: 'Enunciado (stem) obrigatório.' });
    }

    const prompt = [
      'Você é um tutor especialista em concursos públicos e vestibulares.',
      'Analise a questão abaixo de forma clara, objetiva e didática em português.',
      'Explique por que a alternativa correta está certa e, em tópicos curtos, por que as demais estão erradas.',
      '',
      `ENUNCIADO: ${stem}`,
      'ALTERNATIVAS:',
      ...options.map(o => `${o.label}) ${o.content_md}`),
      correct_option ? `GABARITO: ${correct_option}` : '',
      user_option ? `RESPOSTA DO ALUNO: ${user_option}` : ''
    ].filter(Boolean).join('\n');

    const geminiKey = process.env.GEMINI_API_KEY;
    if (geminiKey) {
      const r = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }]
          })
        }
      );
      const data = await r.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) return res.status(200).json({ explanation: text });
      return res.status(500).json({ error: 'Falha ao gerar explicação com Gemini.', details: data });
    }

    const openaiKey = process.env.OPENAI_API_KEY;
    if (openaiKey) {
      const r = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${openaiKey}`
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [{ role: 'user', content: prompt }]
        })
      });
      const data = await r.json();
      const text = data?.choices?.[0]?.message?.content;
      if (text) return res.status(200).json({ explanation: text });
      return res.status(500).json({ error: 'Falha ao gerar explicação com OpenAI.', details: data });
    }

    return res.status(501).json({
      error: 'Configure GEMINI_API_KEY ou OPENAI_API_KEY nas Environment Variables da Vercel para ativar a explicação por IA.'
    });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Erro interno' });
  }
}
