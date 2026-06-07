import { GoogleGenerativeAI } from "@google/generative-ai";

const SYSTEM_PROMPT = `You are CollabNest AI, a productivity and collaboration assistant.
Help users break down projects into tasks, suggest priorities, draft summaries,
and give concise, actionable advice. Be friendly, professional, and brief.`;

export async function chat(req, res) {
  try {
    const { message, history = [] } = req.body;
    if (!message) return res.status(400).json({ message: "message is required" });
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ message: "GEMINI_API_KEY is not configured" });
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    // Use a model ID confirmed available from the Generative API list.
    // Updated to a supported model: models/gemini-2.5-flash
    const model = genAI.getGenerativeModel({
      model: "models/gemini-2.5-flash",
      systemInstruction: SYSTEM_PROMPT,
    });

    // Map incoming roles to the Gemini-accepted roles and sanitize the
    // sequence so the first content sent is a `user` message. Gemini expects
    // the conversation history to start with a user message (system is passed
    // separately via `systemInstruction`). Strip leading non-user entries to
    // avoid errors from invalid role ordering.
    const mappedHistory = history.map((m) => ({
      // Map frontend roles to the roles expected by the Generative API.
      // The API accepts 'model' for assistant replies.
      role: m.role === "assistant" ? "model" : m.role === "system" ? "system" : "user",
      parts: [{ text: m.content }],
    }));

    // Remove leading entries until the first `user` role (if any).
    let sanitizedHistory = mappedHistory.slice();
    while (sanitizedHistory.length > 0 && sanitizedHistory[0].role !== "user") {
      sanitizedHistory.shift();
    }

    const chatSession = model.startChat({ history: sanitizedHistory });

    const result = await chatSession.sendMessage(message);
    const reply = result.response.text();
    res.json({ reply });
  } catch (err) {
    console.error("Gemini error:", err);
    res.status(500).json({ message: err.message || "AI request failed" });
  }
}
