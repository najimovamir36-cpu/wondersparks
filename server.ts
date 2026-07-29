import dotenv from "dotenv";
// .env.local birinchi, so'ng .env — mavjud qiymatlar qayta yozilmaydi
dotenv.config({ path: ".env.local" });
dotenv.config();
import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini AI Client
  const getAi = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is not set. Gemini endpoints will fall back to smart local responses.");
      return null;
    }
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  };

  // Sparky AI Chat Endpoint for Kids Curiosity
  app.post("/api/sparky/chat", async (req, res) => {
    try {
      const { message, category } = req.body;
      const ai = getAi();

      if (!ai) {
        // Fallback friendly response if no key yet
        return res.json({
          reply: `✨ Voy, ${category || 'dunyo'} haqidagi savolingiz JUDA ZO'R! Bilasizmi, koinot sehrli mo'jizalarga to'la! Savol berishda davom eting — siz haqiqiy Qiziquvchi Qahramonsiz! 🌟`,
          followUps: [
            "Nega bulutlar paxtaga o'xshaydi?",
            "Yulduzlar kechasi qanday porlaydi?",
            "Daraxtlar bir-biri bilan gaplasha oladimi?"
          ],
          emotion: "happy"
        });
      }

      const prompt = `Sen — Sparky, 5 yoshdan 10 yoshgacha bo'lgan bolalarning qiziqarli savollariga javob berishni yaxshi ko'radigan mehribon, quvnoq va g'ayratli kichkina ajdarhosan.
Bolaning savoli: "${message}"

Qoidalar:
1. Faqat va faqat O'ZBEK TILIDA javob ber. Bolaga to'g'ridan-to'g'ri, katta ilhom, iliqlik va quvonch bilan murojaat qil. Emojilardan foydalan!
2. Javobni sodda, tushunarli va sehrli tarzda, murakkab so'zlarsiz tushuntir.
3. Tushuntirishni 3-4 ta qisqa, quvnoq gapda ber.
4. Bola keyingi so'rashi mumkin bo'lgan 3 ta qiziqarli, qiziquvchanlikni oshiradigan savol taklif qil (o'zbekcha).
5. Sparky uchun bitta hissiyot tanla: "happy", "excited", "thinking", "starry".

FAQAT quyidagi formatdagi JSON qaytar (matnlar o'zbekcha bo'lsin):
{
  "reply": "quvnoq tushuntirishingiz",
  "followUps": ["1-savol", "2-savol", "3-savol"],
  "emotion": "excited"
}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.0-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          temperature: 0.8,
        }
      });

      const text = response.text || "{}";
      const data = JSON.parse(text);
      res.json(data);
    } catch (err: any) {
      console.error("Sparky AI Chat error:", err);
      res.json({
        reply: "✨ Voy! Sparky ning sehrli shoxchasi bir oz chayqalib ketdi! Lekin bilasizmi, siz savol berganingiz uchun juda aqllisiz! Keling, yana bir qiziqarli savol so'raymiz! 🐉💫",
        followUps: [
          "Nega qushlar ertalab sayraydi?",
          "Kamalak qanday paydo bo'ladi?",
          "Nega okean ko'k rangda?"
        ],
        emotion: "starry"
      });
    }
  });

  // Sparky Magic Story Generator
  app.post("/api/sparky/story", async (req, res) => {
    try {
      const { hero, realm, lesson } = req.body;
      const ai = getAi();

      if (!ai) {
        return res.json({
          title: `${hero || 'Pip'} ning ${realm || 'Osmon Qirolligi'} dagi Buyuk Sarguzashti`,
          pages: [
            {
              pageNumber: 1,
              text: `Quyoshli bir tongda ${hero || 'Pip'} ${realm || 'Osmon Qirolligi'} ga uchib keldi. Hamma yoq sehrli kamalak nurida yarqirab turardi!`,
              imagePrompt: `${hero} ${realm} da, yorqin va quvnoq ranglardagi chiroyli multfilm rasmi`
            },
            {
              pageNumber: 2,
              text: `Sayr qilib yurib, ${hero || 'Pip'} sekin yig'layotgan adashgan yulduzchani topib oldi. U keng jilmayib, iliq quchoq ochdi va mazali mevalar bilan siyladi!`,
              imagePrompt: `${hero} kichkina porlab turgan yulduzchaga yordam berayotgan multfilm rasmi`
            },
            {
              pageNumber: 3,
              text: `Birgalikda ular ${lesson || 'mehr har bir yurakni yoritishi'}ni o'rganishdi! Yulduzcha kechasi baland raqsga tushib, ${hero || 'Pip'} ga abadiy minnatdorchilik bildirdi! Tamom! ✨`,
              imagePrompt: `Porlab turgan yulduzlar va quvnoq qahramonlar bilan bayramona tantana`
            }
          ],
          badgeEarned: "Ertak Kashfiyotchisi ⭐"
        });
      }

      const prompt = `5-8 yoshli bolalar uchun mayin, sehrli, 3 sahifali interaktiv ertak yarat.
Qahramon: ${hero || 'jasur kichkina ajdarho'}
Olam: ${realm || 'bulutlar orasidagi qirollik'}
Mavzu/Hikmat: ${lesson || 'mehr va hamjihatlik'}

Talablar:
1. Faqat va faqat O'ZBEK TILIDA yoz. Ertak sarlavhasi qiziqarli va jozibali bo'lsin.
2. Jami 3 sahifa. Har sahifada 2-3 ta quvnoq, yurakni iyituvchi gap bo'lsin.
3. Har sahifa ijobiy kayfiyat bilan tugasin.
4. Har sahifa uchun rasm tavsifi (imagePrompt) qo'sh.

FAQAT quyidagi JSON qaytar (matnlar o'zbekcha, imagePrompt inglizcha bo'lishi mumkin):
{
  "title": "Ertak Sarlavhasi",
  "pages": [
    { "pageNumber": 1, "text": "1-sahifa matni...", "imagePrompt": "illustration description" },
    { "pageNumber": 2, "text": "2-sahifa matni...", "imagePrompt": "illustration description" },
    { "pageNumber": 3, "text": "3-sahifa matni...", "imagePrompt": "illustration description" }
  ],
  "badgeEarned": "Ertak Kashfiyotchisi ⭐"
}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.0-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          temperature: 0.9,
        }
      });

      const text = response.text || "{}";
      const data = JSON.parse(text);
      res.json(data);
    } catch (err: any) {
      console.error("Sparky Story Error:", err);
      res.status(500).json({ error: "Failed to generate story" });
    }
  });

  // Vite middleware for dev
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`WonderSparks Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
