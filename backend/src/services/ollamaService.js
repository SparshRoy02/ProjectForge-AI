import fetch from 'node-fetch';

const OLLAMA_BASE_URL = process.env.OLLAMA_BASE_URL || 'http://127.0.0.1:11434';
const DEFAULT_MODEL = process.env.DEFAULT_MODEL || 'llama3.2:3b';

/**
 * Checks if Ollama service is reachable and lists installed models
 */
export const checkOllamaHealth = async () => {
  try {
    const response = await fetch(`${OLLAMA_BASE_URL}/api/tags`);
    if (!response.ok) return { available: false, error: 'Ollama endpoint returned status ' + response.status };
    const data = await response.json();
    return { available: true, models: data.models || [] };
  } catch (error) {
    return { available: false, error: error.message };
  }
};

/**
 * Streams completion tokens from Ollama to Express response (SSE)
 */
export const streamOllamaResponse = async ({ messages, model = DEFAULT_MODEL, images = [], res }) => {
  // Set SSE headers FIRST — before any fetch or write so headers are always correct
  if (!res.headersSent) {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no'); // disable nginx buffering if behind proxy
    res.flushHeaders();
  }

  const sendEvent = (payload) => {
    res.write(`data: ${JSON.stringify(payload)}\n\n`);
  };

  try {
    const requestPayload = {
      model: model,
      messages: messages.map(msg => {
        const item = {
          role: msg.sender === 'user' ? 'user' : (msg.sender === 'system' ? 'system' : 'assistant'),
          content: msg.text,
        };
        if (msg.images && msg.images.length > 0) {
          item.images = msg.images; // array of base64 strings for vision
        }
        return item;
      }),
      stream: true,
    };

    const response = await fetch(`${OLLAMA_BASE_URL}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(requestPayload),
    });

    if (!response.ok) {
      const errText = await response.text();
      sendEvent({ error: `Ollama error (${response.status}): ${errText}`, done: true });
      res.end();
      return null;
    }

    let fullText = '';

    for await (const chunk of response.body) {
      const lines = chunk.toString().split('\n').filter(line => line.trim() !== '');
      for (const line of lines) {
        try {
          const parsed = JSON.parse(line);
          if (parsed.message && parsed.message.content) {
            fullText += parsed.message.content;
            sendEvent({ chunk: parsed.message.content, done: false });
          }
          if (parsed.done) {
            sendEvent({ done: true });
            res.end();
            return fullText;
          }
        } catch (e) {
          // ignore non-json lines
        }
      }
    }

    sendEvent({ done: true });
    res.end();
    return fullText;

  } catch (error) {
    console.error('[Ollama Service Error]', error);
    sendEvent({ error: `Failed to stream from Ollama: ${error.message}`, done: true });
    res.end();
    return null;
  }
};
