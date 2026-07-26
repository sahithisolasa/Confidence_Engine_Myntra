import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { SAMPLE_PRODUCTS } from './src/data/products.ts';
import { calculateConfidenceScore } from './src/utils/confidenceEngine.ts';
import { UserProfile } from './src/types.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini API client if API key is present
  const apiKey = process.env.GEMINI_API_KEY;
  let ai: GoogleGenAI | null = null;
  if (apiKey && apiKey !== 'MY_GEMINI_API_KEY') {
    try {
      ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build'
          }
        }
      });
      console.log('Gemini API client initialized successfully on server.');
    } catch (e) {
      console.warn('Gemini API client initialization skipped:', e);
    }
  }

  // API ROUTES
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', serverTime: new Date().toISOString() });
  });

  // Get Products catalogue
  app.get('/api/products', (req, res) => {
    const { category, gender, brand, search } = req.query;
    let filtered = [...SAMPLE_PRODUCTS];

    if (category && category !== 'All') {
      filtered = filtered.filter((p) => p.category.toLowerCase() === (category as string).toLowerCase());
    }

    if (gender && gender !== 'All') {
      filtered = filtered.filter((p) => p.gender.toLowerCase() === (gender as string).toLowerCase() || p.gender === 'Unisex');
    }

    if (brand) {
      filtered = filtered.filter((p) => p.brand.toLowerCase() === (brand as string).toLowerCase());
    }

    if (search) {
      const query = (search as string).toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.brand.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
      );
    }

    res.json({ count: filtered.length, products: filtered });
  });

  // Get product by ID
  app.get('/api/products/:id', (req, res) => {
    const product = SAMPLE_PRODUCTS.find((p) => p.id === req.params.id);
    if (!product) {
      res.status(404).json({ error: 'Product not found' });
      return;
    }
    res.json(product);
  });

  // Calculate AI Confidence Score endpoint
  app.post('/api/confidence/calculate', async (req, res) => {
    try {
      const { productId, userProfile } = req.body as { productId: string; userProfile: UserProfile };
      const product = SAMPLE_PRODUCTS.find((p) => p.id === productId);

      if (!product || !userProfile) {
        res.status(400).json({ error: 'Missing productId or userProfile payload' });
        return;
      }

      // Calculate baseline deterministic score
      const baseResult = calculateConfidenceScore(product, userProfile);

      // If Gemini client is active, generate enhanced AI natural language commentary
      if (ai) {
        try {
          const prompt = `Act as an expert Myntra AI Fashion Stylist and Fit Engineer.
Analyze product "${product.name}" by brand "${product.brand}" (Category: ${product.category}, Price: ₹${product.price}) for user "${userProfile.name}" with physical measurements:
- Gender: ${userProfile.gender}, Height: ${userProfile.heightCm}cm, Weight: ${userProfile.weightKg}kg
- Chest: ${userProfile.chestInches}", Waist: ${userProfile.waistInches}", Hip: ${userProfile.hipInches}", Shoulder: ${userProfile.shoulderWidthInches}"
- Foot Length: ${userProfile.footLengthCm}cm
- Skin Tone: ${userProfile.skinTone}, Preferred Colours: ${userProfile.preferredColours.join(', ')}
- Shopping Purpose: ${userProfile.shoppingPurpose}

The calculated Confidence Score is ${baseResult.overallScore}% (${baseResult.confidenceCategory}). Recommended size is ${baseResult.recommendedSize}.

Provide a concise 2-sentence highly professional AI Decision Summary explaining why this item is a great fit or what caveat to note.`;

          const response = await ai.models.generateContent({
            model: 'gemini-3.6-flash',
            contents: prompt,
            config: {
              temperature: 0.7
            }
          });

          if (response.text) {
            baseResult.aiInsightQuote = response.text.trim();
          }
        } catch (geminiError) {
          console.warn('Gemini enhancement failed, using mathematical fallback:', geminiError);
        }
      }

      res.json(baseResult);
    } catch (err) {
      console.error('Error calculating confidence score:', err);
      res.status(500).json({ error: 'Internal server error calculating confidence score' });
    }
  });

  // Vite development middleware vs Static Production serving
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Myntra Confidence Engine Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
