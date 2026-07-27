import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // Initialize Gemini Client
  const getAiClient = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn('GEMINI_API_KEY environment variable is not defined.');
    }
    return new GoogleGenAI({
      apiKey: apiKey || '',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  };

  // Health check route
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', app: 'LearnBridge' });
  });

  // 1. AI Tutor Endpoint
  app.post('/api/gemini/tutor', async (req, res) => {
    try {
      const { message, history, language = 'km' } = req.body;
      if (!message) {
        return res.status(400).json({ error: 'Message is required.' });
      }

      const ai = getAiClient();
      const systemInstruction = `You are "LearnBridge AI Tutor" (ជំនួយការ AI LearnBridge), an empathetic, highly knowledgeable, and encouraging personal educational assistant for Cambodian and international students.
Language Preference: ${language === 'km' ? 'Respond primarily in Cambodian (Khmer ភាសាខ្មែរ), with English terms where helpful in parentheses.' : 'Respond in clear English.'}
Guidelines:
- Explain difficult concepts simply with step-by-step breakdowns, formatting equations or code cleanly.
- Be supportive, encouraging, and clear. Use bullet points or numbered lists when explaining multi-step solutions.
- Keep responses engaging, accurate, and easy to read.`;

      const contents = [];
      if (Array.isArray(history)) {
        for (const item of history) {
          contents.push({
            role: item.role === 'user' ? 'user' : 'model',
            parts: [{ text: item.text }],
          });
        }
      }
      contents.push({
        role: 'user',
        parts: [{ text: message }],
      });

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: contents,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      const replyText = response.text || 'សុំទោស ខ្ញុំមិនអាចបង្កើតចម្លើយបានទេនៅពេលនេះ។ សូមព្យាយាមម្តងទៀត។';
      res.json({ reply: replyText });
    } catch (err: any) {
      console.error('Error in /api/gemini/tutor:', err);
      res.status(500).json({ error: 'Failed to process AI tutor request', details: err?.message });
    }
  });

  // 2. Generate Custom Quiz Endpoint
  app.post('/api/gemini/generate-quiz', async (req, res) => {
    try {
      const { topic, difficulty = 'Intermediate', language = 'km' } = req.body;
      if (!topic) {
        return res.status(400).json({ error: 'Topic is required.' });
      }

      const ai = getAiClient();
      const prompt = `Generate a 4-question multiple-choice quiz about "${topic}" suitable for a ${difficulty} level student.
Language constraint: Provide questions, options, and explanations in ${language === 'km' ? 'Khmer (ភាសាខ្មែរ) with Khmer translations' : 'English'}.
Ensure exactly 4 options per question and specify 0-based index for correct answer.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              quizTitle: { type: Type.STRING },
              questions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    question: { type: Type.STRING },
                    questionKm: { type: Type.STRING },
                    options: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    optionsKm: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    correctAnswer: { type: Type.INTEGER, description: 'Index 0 to 3' },
                    explanation: { type: Type.STRING },
                    explanationKm: { type: Type.STRING },
                  },
                  required: ['id', 'question', 'options', 'correctAnswer', 'explanation'],
                },
              },
            },
            required: ['quizTitle', 'questions'],
          },
        },
      });

      const jsonStr = response.text?.trim() || '{}';
      const parsedData = JSON.parse(jsonStr);
      res.json(parsedData);
    } catch (err: any) {
      console.error('Error generating quiz:', err);
      res.status(500).json({ error: 'Failed to generate quiz', details: err?.message });
    }
  });

  // 3. Generate Custom Flashcards Endpoint
  app.post('/api/gemini/generate-flashcards', async (req, res) => {
    try {
      const { topic, count = 5, language = 'km' } = req.body;
      if (!topic) {
        return res.status(400).json({ error: 'Topic is required.' });
      }

      const ai = getAiClient();
      const prompt = `Create ${count} study flashcards for topic "${topic}".
Language constraint: Provide terms, definitions, and brief examples in ${language === 'km' ? 'Khmer (ភាសាខ្មែរ) along with English terms.' : 'English.'}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              deckTitle: { type: Type.STRING },
              cards: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    term: { type: Type.STRING },
                    termKm: { type: Type.STRING },
                    definition: { type: Type.STRING },
                    definitionKm: { type: Type.STRING },
                    example: { type: Type.STRING },
                    exampleKm: { type: Type.STRING },
                  },
                  required: ['id', 'term', 'definition'],
                },
              },
            },
            required: ['deckTitle', 'cards'],
          },
        },
      });

      const jsonStr = response.text?.trim() || '{}';
      const parsedData = JSON.parse(jsonStr);
      res.json(parsedData);
    } catch (err: any) {
      console.error('Error generating flashcards:', err);
      res.status(500).json({ error: 'Failed to generate flashcards', details: err?.message });
    }
  });

  // 4. Summarize Lesson / Note Endpoint
  app.post('/api/gemini/summarize-lesson', async (req, res) => {
    try {
      const { text, language = 'km' } = req.body;
      if (!text) {
        return res.status(400).json({ error: 'Text content is required.' });
      }

      const ai = getAiClient();
      const prompt = `Summarize the following educational content in ${language === 'km' ? 'Khmer (ភាសាខ្មែរ)' : 'English'}.
Provide:
1. Executive Summary (2-3 sentences)
2. 4-5 Bulleted Key Takeaways
3. 2 Practical Review Questions with answers.

Content to summarize:
${text}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
      });

      res.json({ summary: response.text || 'Could not generate summary.' });
    } catch (err: any) {
      console.error('Error in summarize-lesson:', err);
      res.status(500).json({ error: 'Failed to summarize lesson', details: err?.message });
    }
  });

  // Vite middleware in dev or static serving in production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`LearnBridge full-stack server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
