const express = require("express");
const router = express.Router();
const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

router.post("/", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) return res.json({ reply: "🤖 Please type something!" });

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini", // or "gpt-4.1" if available
      messages: [{ role: "user", content: message }],
    });

    const reply = completion.choices[0].message.content;
    res.json({ reply });
  } catch (err) {
    console.error("Chat error:", err.message);
    res.status(500).json({ reply: "⚠️ Error connecting to AI." });
  }
});

module.exports = router;
