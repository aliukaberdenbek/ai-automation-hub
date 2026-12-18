export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Зөвхөн POST хүсэлт зөвшөөрнө." });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "GEMINI_API_KEY тохиргоо серверт олдсонгүй. Vercel Environment Variables-ийг шалга." });
  }

  const body = req.body || {};
  const task = body.task === "script" ? "script" : body.task === "ideas" ? "ideas" : null;
  if (!task) return res.status(400).json({ error: "Тодорхойгүй хүсэлт." });

  const clean = (value, max = 500) => String(value ?? "").trim().slice(0, max);
  const topic = clean(body.topic, 300);
  if (!topic) return res.status(400).json({ error: "Сэдвээ оруулна уу." });

  let prompt;
  if (task === "ideas") {
    const platform = clean(body.platform, 80);
    const kind = clean(body.kind, 80);
    const audience = clean(body.audience, 120);
    prompt = `Чи Монгол хэлээр контентын стратегич. ${platform} платформд зориулж "${topic}" сэдвээр ${kind} төрлийн 7 өвөрмөц, давтагдаагүй контентын санаа гарга. Зорилтот үзэгч: ${audience || "ерөнхий үзэгчид"}. Санаа бүрт богино гарчиг, эхний 2 секундийн hook, юу харуулахыг 1 өгүүлбэрээр бич. Хэт ерөнхий зөвлөгөө бүү өг. Монгол хэлээр цэгцтэй жагсаалт гарга.`;
  } else {
    const duration = clean(body.duration, 40);
    const tone = clean(body.tone, 80);
    const language = clean(body.language, 40);
    prompt = `Чи мэргэжлийн богино видео зохиолч. Сэдэв: "${topic}". Үргэлжлэх хугацаа: ${duration}. Өнгө аяс: ${tone}. Хэл: ${language}. Бэлэн уншиж болох, ярианы байгалийн хэлтэй зохиол бич. Бүтэц: 1) эхний 2-3 секундийн хүчтэй hook, 2) үндсэн хэсэг, 3) сонирхолтой эргэлт эсвэл гол санаа, 4) CTA. Мөн кадр, дэлгэцийн текст, B-roll-ийн товч заавар нэм. Хийсвэр placeholder бүү ашигла, тодорхой жишээ оруул.`;
  }

  try {
    const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey
      },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.8, maxOutputTokens: 1800 }
      })
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const message = data?.error?.message || "Gemini API хүсэлтийг боловсруулж чадсангүй.";
      return res.status(response.status >= 400 && response.status < 600 ? response.status : 502)
        .json({ error: message });
    }

    const text = (data.candidates?.[0]?.content?.parts || [])
      .map(part => part.text || "")
      .join("\n").trim();

    if (!text) return res.status(502).json({ error: "Gemini хоосон хариу буцаалаа. Дахин оролдоно уу." });
    return res.status(200).json({ text, model: "gemini-3.5-flash-lite" });
  } catch (error) {
    return res.status(502).json({ error: "Gemini сервертэй холбогдож чадсангүй. Интернэт эсвэл API тохиргоог шалга." });
  }
}