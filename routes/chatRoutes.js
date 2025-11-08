import express from 'express';
import { GoogleAuth } from 'google-auth-library';

const router = express.Router();

// POST /api/chat
// Body: { message: string, provider?: 'openai' }
router.post('/', async (req, res) => {
  try {
    const { message, provider } = req.body || {};
    if (!message || typeof message !== 'string') {
      return res.status(400).json({ success: false, message: 'Message is required' });
    }

    // If OPENAI_API_KEY is set and provider=openai, forward to OpenAI Chat API
    if (provider === 'openai' && process.env.OPENAI_API_KEY) {
      try {
        const resp = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
          },
          body: JSON.stringify({
            model: 'gpt-3.5-turbo',
            messages: [{ role: 'user', content: message }],
            max_tokens: 500,
          }),
        });

        if (!resp.ok) {
          const errText = await resp.text();
          return res.status(502).json({ success: false, message: 'OpenAI error', error: errText });
        }

        const data = await resp.json();
        const reply = data.choices?.[0]?.message?.content || 'No response from OpenAI';
        return res.json({ success: true, reply, provider: 'openai' });
      } catch (err) {
        console.error('OpenAI forward error:', err);
        return res.status(502).json({ success: false, message: 'OpenAI request failed', error: err.message });
      }
    }

    // If GOOGLE_API_KEY is set and provider=google, forward to Google's Generative Language API (Generative Language / PaLM)
    if (provider === 'google' && process.env.GOOGLE_API_KEY) {
      try {
        // Use the Generative Language API v1beta2 text generation endpoint.
        // Assumption: API key can be passed as a query parameter `?key=`.
        const url = `https://generativelanguage.googleapis.com/v1beta2/models/text-bison-001:generate?key=${process.env.GOOGLE_API_KEY}`;
        const resp = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            prompt: { text: message },
            maxOutputTokens: 512,
          }),
        });

        if (!resp.ok) {
          const errText = await resp.text();
          return res.status(502).json({ success: false, message: 'Google API error', error: errText });
        }

        const data = await resp.json();
        // Response shape varies; try a couple of likely fields
        const reply = data.candidates?.[0]?.output || data.output || data.candidates?.[0]?.content || JSON.stringify(data).slice(0, 1000);
        return res.json({ success: true, reply, provider: 'google' });
      } catch (err) {
        console.error('Google forward error:', err);
        return res.status(502).json({ success: false, message: 'Google request failed', error: err.message });
      }
    }

    // If provider=vertex, prefer service-account (GoogleAuth) flow when available, otherwise fall back to API key
    if (provider === 'vertex') {
      const project = process.env.VERTEX_PROJECT_ID;
      const location = process.env.VERTEX_LOCATION || 'us-central1';
      const model = process.env.VERTEX_MODEL_ID || 'text-bison@001';

      if (!project) {
        return res.status(400).json({ success: false, message: 'VERTEX_PROJECT_ID is required in server env for provider=vertex' });
      }

      // If service account key is provided, use google-auth-library to get an access token and call Vertex with OAuth
      if (process.env.GOOGLE_SERVICE_ACCOUNT_KEY || process.env.GOOGLE_APPLICATION_CREDENTIALS) {
        try {
          const auth = new GoogleAuth({
            credentials: process.env.GOOGLE_SERVICE_ACCOUNT_KEY ? JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_KEY) : undefined,
            scopes: ['https://www.googleapis.com/auth/cloud-platform'],
          });

          const client = await auth.getClient();
          const url = `https://${location}-aiplatform.googleapis.com/v1/projects/${project}/locations/${location}/models/${model}:predict`;

          const body = {
            instances: [{ content: message }],
            parameters: { maxOutputTokens: 512 },
          };

          const response = await client.request({ url, method: 'POST', data: body });
          const data = response.data;

          const pred = data.predictions?.[0];
          let reply = null;
          if (pred) {
            reply = pred.content || pred.generatedText || pred.output || pred.candidates?.[0]?.content || JSON.stringify(pred).slice(0, 1500);
          } else {
            reply = JSON.stringify(data).slice(0, 1500);
          }

          return res.json({ success: true, reply, provider: 'vertex' });
        } catch (err) {
          console.error('Vertex (service account) forward error:', err);
          return res.status(502).json({ success: false, message: 'Vertex (service account) request failed', error: err.message });
        }
      }

      // Fallback: use API key if set (less recommended)
      if (process.env.GOOGLE_API_KEY) {
        try {
          const url = `https://${location}-aiplatform.googleapis.com/v1/projects/${project}/locations/${location}/models/${model}:predict?key=${process.env.GOOGLE_API_KEY}`;
          const body = { instances: [{ content: message }], parameters: { maxOutputTokens: 512 } };
          const resp = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
          if (!resp.ok) {
            const errText = await resp.text();
            return res.status(502).json({ success: false, message: 'Vertex API error', error: errText });
          }
          const data = await resp.json();
          const pred = data.predictions?.[0];
          const reply = pred ? pred.content || pred.generatedText || pred.output || pred.candidates?.[0]?.content || JSON.stringify(pred).slice(0, 1500) : JSON.stringify(data).slice(0, 1500);
          return res.json({ success: true, reply, provider: 'vertex' });
        } catch (err) {
          console.error('Vertex (API key) forward error:', err);
          return res.status(502).json({ success: false, message: 'Vertex (API key) request failed', error: err.message });
        }
      }

      // If neither service account nor API key is available
      return res.status(400).json({ success: false, message: 'No credentials configured for Vertex (set GOOGLE_SERVICE_ACCOUNT_KEY or GOOGLE_API_KEY or use ADC).' });
    }

    // Simple rule-based fallback responder
    const text = message.toLowerCase().trim();
    let reply = "Sorry, I don't understand that yet. Try asking 'help' or 'summarize:'";

    if (text.includes('hello') || text.includes('hi')) reply = 'Hello! How can I help you today?';
    else if (text.includes('help')) reply = "You can ask me to: register/login usage, create content, or summarize a short text. Try: 'summarize: <text>'";
    else if (text.startsWith('summarize:')) {
      const toSumm = message.split(':').slice(1).join(':').trim();
      if (!toSumm) reply = 'Please provide text to summarize after `summarize:`';
      else {
        // naive summary: return first sentence or up to 160 chars
        const firstSentence = toSumm.split(/[.?!]\s/)[0];
        reply = firstSentence.length < 160 ? firstSentence : firstSentence.slice(0, 157) + '...';
      }
    } else if (text.includes('note') || text.includes('save')) reply = "To save content, use the Dashboard 'Add Content' form or call POST /api/content with title and type.";
    else if (text.includes('who are you')) reply = 'I am a lightweight chatbot built into your Synapse app — I can demo simple responses or forward to OpenAI if configured.';
    else reply = `You said: "${message}" — (demo bot echo).`;

    return res.json({ success: true, reply, provider: 'local' });
  } catch (err) {
    console.error('Chat error:', err);
    return res.status(500).json({ success: false, message: err.message });
  }
});

export default router;
