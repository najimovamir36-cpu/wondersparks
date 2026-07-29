import { GoogleGenAI } from '@google/genai';

// Vercel Serverless Function: Sparky sehrli ertak generatori
export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const { hero, realm, lesson } = req.body || {};
  const apiKey = process.env.GEMINI_API_KEY;

  const fallback = {
    title: `${hero || 'Pip'} ning ${realm || 'Osmon Qirolligi'} dagi Buyuk Sarguzashti`,
    pages: [
      {
        pageNumber: 1,
        text: `Quyoshli bir tongda ${hero || 'Pip'} ${realm || 'Osmon Qirolligi'} ga uchib keldi. Hamma yoq sehrli kamalak nurida yarqirab turardi!`,
        imagePrompt: `${hero} in ${realm}, bright cheerful cartoon illustration`,
      },
      {
        pageNumber: 2,
        text: `Sayr qilib yurib, ${hero || 'Pip'} sekin yig'layotgan adashgan yulduzchani topib oldi. U keng jilmayib, iliq quchoq ochdi va mazali mevalar bilan siyladi!`,
        imagePrompt: `${hero} helping a tiny glowing star, cartoon`,
      },
      {
        pageNumber: 3,
        text: `Birgalikda ular ${lesson || 'mehr har bir yurakni yoritishi'}ni o'rganishdi! Yulduzcha kechasi baland raqsga tushib, ${hero || 'Pip'} ga abadiy minnatdorchilik bildirdi! Tamom! ✨`,
        imagePrompt: `festive celebration with glowing stars and cheerful characters`,
      },
    ],
    badgeEarned: 'Ertak Kashfiyotchisi ⭐',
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
      model: 'gemini-2.0-flash',
      contents: prompt,
      config: { responseMimeType: 'application/json', temperature: 0.9 },
    });

    const data = JSON.parse(response.text || '{}');
    res.json(data);
  } catch (err) {
    console.error('Sparky story error:', err);
    res.json(fallback);
  }
}
