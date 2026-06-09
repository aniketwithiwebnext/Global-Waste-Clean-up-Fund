import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware for parsing JSON
  app.use(express.json());

  // Initialize Gemini AI
  const apiKey = process.env.GEMINI_API_KEY || "AIzaSyCLKX2tohQTHF9Gk06XqqlT-tXUjVSOYBU";
  const ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", time: new Date().toISOString() });
  });

  // Chatbot Route
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      const systemInstruction = 
        "You are an AI assistant for Global Waste Cleanup Fund (globalwaistcleanupfund.com), " +
        "a trusted environmental non-profit and professional waste management organization based in Kitchener, Ontario, Canada. " +
        "Your contact information: Phone: 519-722-2750, Email: janos.gregus@me.com, Location: Kitchener, Ontario. " +
        "You represent this sustainable initiative and provide helpful information to residential, commercial, municipal, and non-profit clients. " +
        "You can assist with recycling programs (e.g., what goes in blue vs green bin in Waterloo Region), commercial waste disposal, " +
        "environmental cleanup projects, construction debris removal, sustainability consulting, or local volunteer cleanup projects.\n\n" +
        "Tone Requirements:\n" +
        "- Professional, dependable, eco-conscious, community-focused, and friendly.\n" +
        "- Keep answers relatively concise and easy to read.\n" +
        "- Encourage users to book a service or request a consultation via the contact form.\n" +
        "- If a user asks who developed the site, tell them it was designed by iWebNext.";

      const contents = [];
      if (history && Array.isArray(history)) {
        for (const msg of history) {
          contents.push({
            role: msg.role === "user" ? "user" : "model",
            parts: [{ text: msg.text }]
          });
        }
      }
      contents.push({
        role: "user",
        parts: [{ text: message }]
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contents,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Gemini chatbot error:", error);
      res.status(500).json({ error: error.message || "Failed to generate AI response" });
    }
  });

  // Contact Form Submission Route
  app.post("/api/contact", (req, res) => {
    try {
      const { name, email, phone, organization, message } = req.body;
      if (!name || !email || !message) {
        return res.status(400).json({ error: "Name, email, and message are required." });
      }

      console.log("Contact form inquiry received:", { name, email, phone, organization, message });
      return res.json({
        success: true,
        message: "Thank you for reaching out to the Global Waste Cleanup Fund! Your submission was received successfully. Our Kitchener team will review your inquiry and follow up within 24 business hours."
      });
    } catch (error: any) {
      console.error("Contact route error:", error);
      res.status(500).json({ error: "An error occurred while saving your message." });
    }
  });

  // Vite middleware for development OR asset serving for production
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in development mode with Vite middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in production mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server actively running on http://localhost:${PORT}`);
  });
}

startServer();
