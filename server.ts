import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Secure Server-Side Gemini API Client Initialization
// Lazy-initialized inside handler to avoid startup crash if key is missing
let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is not configured.');
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
  }
  return aiClient;
}

// 1. API: Premium AI Concierge secure proxy route
app.post('/api/ai-assistant', async (req, res) => {
  try {
    const { prompt, history } = req.body;
    
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    const ai = getAiClient();

    // Construct full system instruction with the electronics catalog
    const systemInstruction = `You are the elite AI Concierge for Aero International, a hyper-premium electronics boutique competing with Apple, Samsung, Best Buy and Leica.
We offer the following elite specimens (refer to them by their full names to trigger interactive cards):
- Aero X15 Pro Titanium ($1199, Smartphone, Grade 5 Titanium, 200MP Triple Camera, 6.7" OLED 120Hz)
- AeroBook Carbon 16 ($2499, Laptop, Forged Carbon case, Core Ultra 9, RTX 4070, 3.2K mini-LED)
- Zenith Apex Core PC ($3899, Liquid-Cooled Desktop, Ryzen 9, dual RAID 0 PCIe Gen5, RTX 4090)
- X-Console Prime Pro ($699, Console, 120 FPS at 4K, hardware raytracing, Omega compute unit)
- Chronos Horizon Edition ($450, Smart Watch, EKG / GPS L1+L5 sensors, micro-OLED 2000nits, Grade 5 Titanium)
- OmniTab Ultra 13 ($999, Tablet, Tandem Double-OLED display, matte paper-feel glass, Aero M3 core)
- Acoustic Elite Studio WH-5 ($349, Over-ear Headphones, 40mm driver, lambskin leather memory-foam, Neural ANC)
- Vision OLED Cinema 77 ($2999, MLA OLED TV, Dolby Vision IQ, Acoustic Screen vibration sound, 120W)
- Leica Lux Vintage Q3 ($4999, Camera, 60.3MP full-frame, German handmade premium brass, Summilux 28mm lens)

Answer customer questions elegantly, with deep technical sophistication, and focus on luxury build materials. Recommend 1-3 specific specimens from our listing if relevant to their search query. Keep responses conversational, concise, and professional. Avoid sales-pitch jargon. Ensure you mention the exact product name (e.g. "Aero X15 Pro Titanium") so the interface can render interactive purchase blocks for them!`;

    // Map history to standard contents format if provided, otherwise send single message
    let contents = prompt;
    if (history && history.length > 0) {
      // Map previous turns
      const previousParts = history.map((h: any) => ({
        role: h.role,
        parts: [{ text: h.text }]
      }));
      contents = [...previousParts, { role: 'user', parts: [{ text: prompt }] }];
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: contents,
      config: {
        systemInstruction,
        temperature: 0.7
      }
    });

    const reply = response.text || "Our systems are operating with extreme care. How else may I advise you?";
    res.json({ reply });

  } catch (err: any) {
    console.error('Error in AI Assistant secure proxy:', err.message);
    res.status(500).json({ 
      error: 'Failed to reach AI concierge service', 
      details: err.message,
      reply: "I am having a brief synchronization error with my neural servers. Our catalog is fully browsable in the main interface below." 
    });
  }
});

// 2. Setup Vite dev mode or serve built dist directory
async function initializeServer() {
  if (process.env.NODE_ENV !== 'production') {
    console.log('Mounting Vite middleware in development mode...');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    console.log('Serving production static assets...');
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Enterprise server online. Reachable at http://localhost:${PORT}`);
  });
}

initializeServer().catch(err => {
  console.error('Failed to initialize server:', err);
});
