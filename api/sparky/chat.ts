import { GoogleGenAI } from '@google/genai';

// Vercel Serverless Function: Sparky AI chat (bolalar qiziquvchanligi uchun)
export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const { message, category } = req.body || {};
  const apiKey = process.env.GEMINI_API_KEY;

  // Kalit bo'lmasa yoki xato bo'lsa — o'zbekcha "fallback" javob
  const fallback = {
    reply: `✨ Voy, ${category || 'dunyo'} haqidagi savolingiz JUDA ZO'R! Bilasizmi, koinot sehrli mo'jizalarga to'la! Savol berishda davom eting — siz haqiqiy Qiziquvchi Qahramonsiz! 🌟`,
    followUps: [
      "Nega bulutlar paxtaga o'xshaydi?",
      'Yulduzlar kechasi qanday porlaydi?',
      "Daraxtlar bir-biri bilan gaplasha oladimi?",
    ],
    emotion: 'happy',
  };

  if (!apiKey) {
    res.json(fallback);
    return;
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'wondersparks-app' } },
    });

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
      model: 'gemini-2.0-flash',
      contents: prompt,
      config: { responseMimeType: 'application/json', temperature: 0.8 },
    });

    const data = JSON.parse(response.text || '{}');
    res.json(data);
  } catch (err) {
    console.error('Sparky chat error:', err);
    res.json({
      reply: "✨ Voy! Sparky ning sehrli shoxchasi bir oz chayqalib ketdi! Lekin bilasizmi, siz savol berganingiz uchun juda aqllisiz! Keling, yana bir qiziqarli savol so'raymiz! 🐉💫",
      followUps: [
        "Nega qushlar ertalab sayraydi?",
        'Kamalak qanday paydo bo\'ladi?',
        'Nega okean ko\'k rangda?',
      ],
      emotion: 'starry',
    });
  }
}
