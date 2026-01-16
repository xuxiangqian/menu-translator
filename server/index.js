import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { GoogleGenAI, Type, Modality } from '@google/genai';

const PORT = Number(process.env.PORT) || 8787;
const API_KEY = process.env.GEMINI_API_KEY || process.env.API_KEY;

const app = express();
app.use(cors());
app.use(express.json({ limit: '15mb' }));

const ai = API_KEY ? new GoogleGenAI({ apiKey: API_KEY }) : null;

app.get('/healthz', (_req, res) => {
  res.json({ ok: true });
});

app.post('/api/translate', async (req, res) => {
  if (!ai) {
    return res.status(500).json({ error: 'Missing GEMINI_API_KEY' });
  }

  const { base64Image, mimeType } = req.body || {};
  if (!base64Image || typeof base64Image !== 'string') {
    return res.status(400).json({ error: 'base64Image is required' });
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: typeof mimeType === 'string' && mimeType ? mimeType : 'image/jpeg',
              data: base64Image,
            },
          },
          {
            text:
              'Extract menu items from this image. Translate Chinese menu names into professional English names. ' +
              'Provide a short English description for each item and relevant tags (e.g., Spicy, Vegetarian). ' +
              'Output ONLY a JSON array of items.',
          },
        ],
      },
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              nameEn: { type: Type.STRING },
              nameCn: { type: Type.STRING },
              descriptionEn: { type: Type.STRING },
              tags: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
            },
            required: ['nameEn', 'nameCn'],
          },
        },
      },
    });

    const rawText = response.text || '[]';
    let items = [];
    try {
      items = JSON.parse(rawText);
    } catch (parseError) {
      console.error('Failed to parse Gemini response', parseError, rawText);
      return res.status(502).json({ error: 'Invalid Gemini response' });
    }

    if (!Array.isArray(items)) {
      items = [];
    }

    const now = Date.now();
    const normalized = items.map((item, index) => ({
      id: item?.id ?? `item-${now}-${index}`,
      nameEn: item?.nameEn ?? '',
      nameCn: item?.nameCn ?? '',
      descriptionEn: item?.descriptionEn,
      tags: Array.isArray(item?.tags) ? item.tags : undefined,
    }));

    return res.json(normalized);
  } catch (error) {
    console.error('Translate failed', error);
    return res.status(500).json({ error: 'Translate failed' });
  }
});

app.post('/api/tts', async (req, res) => {
  if (!ai) {
    return res.status(500).json({ error: 'Missing GEMINI_API_KEY' });
  }

  const { text } = req.body || {};
  if (!text || typeof text !== 'string') {
    return res.status(400).json({ error: 'text is required' });
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-preview-tts',
      contents: [{ parts: [{ text: `Say clearly: ${text}` }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' },
          },
        },
      },
    });

    const base64Audio =
      response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

    if (!base64Audio) {
      return res.status(502).json({ error: 'No audio returned' });
    }

    const audioBuffer = Buffer.from(base64Audio, 'base64');
    res.setHeader('Content-Type', 'application/octet-stream');
    res.setHeader('Cache-Control', 'no-store');
    return res.send(audioBuffer);
  } catch (error) {
    console.error('TTS failed', error);
    return res.status(500).json({ error: 'TTS failed' });
  }
});

app.listen(PORT, () => {
  console.log(`API server listening on http://localhost:${PORT}`);
});
