require("dotenv").config();
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", app: "AI Study Buddy" });
});

app.post("/api/ask", async (req, res) => {
  const { question, mode } = req.body || {};
  if (!question || typeof question !== "string" || question.trim().length < 3) {
    return res.status(400).json({ error: "Please enter a question with at least 3 characters." });
  }
  if (question.length > 2000) {
    return res.status(400).json({ error: "Please keep your question under 2,000 characters." });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.json({
      answer: `Demo mode: I received your request to ${mode === "plan" ? "create a study plan for" : "explain"} "${question.trim()}".\\n\\nTo enable AI-generated answers, add your Gemini API key to a .env file as GEMINI_API_KEY=your_key, then restart the server.\\n\\nStudy tip: break this topic into small sections, write down the key terms, and test yourself without looking at your notes.`,
      demo: true
    });
  }

  try {
    const task = mode === "plan"
      ? `Create a practical, beginner-friendly study plan for this topic or goal: ${question.trim()}. Include sessions, breaks, and a short self-test.`
      : `Explain this topic in simple student-friendly language: ${question.trim()}. Use a short definition, clear points, and one example.`;
    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=" + encodeURIComponent(apiKey),
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: task }] }] })
      }
    );
    const data = await response.json();
    if (!response.ok) {
      return res.status(502).json({ error: data.error?.message || "The AI service could not process the request." });
    }
    const answer = data.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("\\n").trim();
    return res.json({ answer: answer || "I couldn't generate an answer. Please try again." });
  } catch (_error) {
    return res.status(500).json({ error: "Something went wrong while contacting the AI service. Please try again." });
  }
});

app.get("*", (_req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));

app.listen(PORT, () => console.log(`AI Study Buddy running at http://localhost:${PORT}`));