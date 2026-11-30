import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

/**
 * Loads key=value pairs from .env into process.env without external dependencies.
 */
function loadEnvFile() {
  const envPath = path.join(rootDir, '.env');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf-8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIndex = trimmed.indexOf('=');
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    const value = trimmed.slice(eqIndex + 1).trim();
    if (key && !(key in process.env)) {
      process.env[key] = value;
    }
  }
}

loadEnvFile();

const PORT = Number(process.env.PORT) || 5001;

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(JSON.stringify(payload));
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    });
    res.end();
    return;
  }

  // Health check endpoint
  if (req.method === 'GET' && req.url === '/api/health') {
    const apiKey = process.env.ROBOFLOW_API_KEY || '';
    const configured = Boolean(apiKey && apiKey !== 'your_roboflow_api_key_here');
    sendJson(res, 200, {
      status: 'ok',
      roboflowConfigured: configured,
      diseaseModelId: process.env.ROBOFLOW_MODEL_ID || 'tomato-leaf-disease-detection/1',
      pestModelId: process.env.ROBOFLOW_PEST_MODEL_ID || '',
    });
    return;
  }

  // Roboflow Tomato Disease Inference Proxy
  if (req.method === 'POST' && req.url === '/api/roboflow-detect') {
    const apiKey = process.env.ROBOFLOW_API_KEY || '';
    let rawBody = '';
    for await (const chunk of req) {
      rawBody += chunk;
      if (rawBody.length > 12 * 1024 * 1024) {
        sendJson(res, 413, { error: 'Image is too large. Please upload an image smaller than 8 MB.' });
        return;
      }
    }

    let body;
    try {
      body = JSON.parse(rawBody);
    } catch {
      sendJson(res, 400, { error: 'Invalid JSON request body.' });
      return;
    }

    const mode = body?.mode === 'pest' ? 'pest' : 'disease';
    const modelId = mode === 'pest'
      ? process.env.ROBOFLOW_PEST_MODEL_ID || ''
      : process.env.ROBOFLOW_MODEL_ID || 'tomato-leaf-disease-detection/1';

    if (!apiKey || apiKey === 'your_roboflow_api_key_here') {
      sendJson(res, 400, {
        error: 'Roboflow API key is not configured. Open .env, set ROBOFLOW_API_KEY, and restart the backend server.',
      });
      return;
    }
    if (!modelId) {
      sendJson(res, 400, { error: 'Pest model is not configured. Set ROBOFLOW_PEST_MODEL_ID in .env and restart the backend.' });
      return;
    }

    const { imageBase64 } = body || {};
    if (!imageBase64 || typeof imageBase64 !== 'string') {
      sendJson(res, 400, { error: 'Missing Base64 image data.' });
      return;
    }

    try {
      // Send Base64 image to Roboflow Inference API (key stays on server)
      const roboflowUrl = `https://detect.roboflow.com/${modelId}?api_key=${encodeURIComponent(apiKey)}`;
      const rfResponse = await fetch(roboflowUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: imageBase64,
      });

      const rfText = await rfResponse.text();
      let rfData;
      try {
        rfData = JSON.parse(rfText);
      } catch {
        sendJson(res, 502, { error: 'Unexpected non-JSON response from Roboflow API.' });
        return;
      }

      if (!rfResponse.ok) {
        sendJson(res, rfResponse.status, {
          error: rfData?.message || rfData?.error || `Roboflow API error (${rfResponse.status})`,
        });
        return;
      }

      sendJson(res, 200, {
        modelId,
        mode,
        data: rfData,
      });
    } catch (err) {
      sendJson(res, 502, {
        error: `Failed to reach Roboflow API: ${err.message}`,
      });
    }
    return;
  }

  sendJson(res, 404, { error: 'Not found' });
});

server.listen(PORT, () => {
  console.log(`[Smart Agriculture API] Secure Roboflow proxy running at http://localhost:${PORT}`);
});
