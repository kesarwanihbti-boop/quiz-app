const express = require("express");
require("dotenv").config({ quiet: true });
const cors = require("cors");
const dns = require("dns");
const mongoose = require("mongoose");
const path = require("path");

const mongoUri = process.env.MONGODB_URI;
const hasPlaceholderMongoUri = mongoUri && /<cluster-url>|cluster0\.abc123\.mongodb\.net/i.test(mongoUri);
const mongoDnsServers = (process.env.MONGODB_DNS_SERVERS || "1.1.1.1,8.8.8.8")
  .split(",")
  .map(server => server.trim())
  .filter(Boolean);

if (hasPlaceholderMongoUri) {
  console.log("MONGODB_URI still contains a placeholder Atlas cluster URL. Replace it with your real Atlas connection string.");
} else if (mongoUri) {
  if (mongoUri.startsWith("mongodb+srv://") && mongoDnsServers.length) {
    dns.setServers(mongoDnsServers);
  }

  mongoose.connect(mongoUri)
    .then(() => console.log("MongoDB connected"))
    .catch(err => {
      console.error("MongoDB connection failed:", err.message);
    });
} else {
  console.log("MONGODB_URI is missing. Database routes will not work.");
}

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.send("Quiz API is running 🚀");
});

function normalizeGeneratedQuestions(questions, defaults) {
  return questions
    .map((question, index) => {
      const answer = String(question.answer || "").trim();
      const prompt = String(question.question || "").trim();
      const options = Array.isArray(question.options)
        ? question.options.map(option => String(option).trim()).filter(Boolean)
        : [];

      if (!prompt || !answer || options.length < 4) return null;

      const uniqueOptions = [...new Set([answer, ...options])].slice(0, 4);

      return {
        id: `ai-real-${Date.now()}-${index}`,
        section: defaults.section,
        chapter: defaults.chapter,
        difficulty: defaults.difficulty,
        quiz: defaults.quiz,
        question: prompt,
        options: uniqueOptions,
        answer
      };
    })
    .filter(Boolean);
}

app.post("/generate-questions", async (req, res) => {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey || apiKey === "your-gemini-api-key") {
    return res.status(503).json({
      message: "GEMINI_API_KEY is missing. Add it to .env and restart the server to generate real AI questions."
    });
  }

  const section = String(req.body.section || "Quantitative").trim();
  const chapter = String(req.body.chapter || req.body.topic || "General").trim();
  const difficulty = String(req.body.difficulty || "Easy").trim();
  const quiz = String(req.body.quiz || "Quiz1").trim();
  const topic = String(req.body.topic || chapter).trim();
  const count = Math.min(20, Math.max(1, Number(req.body.count) || 5));

  try {
    const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      headers: {
        "x-goog-api-key": apiKey,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [
              {
                text: [
                  "You are an expert aptitude test question setter.",
                  "Create original, exam-ready multiple-choice questions.",
                  `Section: ${section}`,
                  `Chapter: ${chapter}`,
                  `Topic: ${topic}`,
                  `Difficulty: ${difficulty}`,
                  `Quiz: ${quiz}`,
                  `Count: ${count}`,
                  "Rules:",
                  "- Respect the exact topic and difficulty.",
                  "- Difficult questions must require multi-step reasoning.",
                  "- Avoid repeating the same pattern.",
                  "- Each question must have exactly 4 options.",
                  "- The answer must exactly match one of the options."
                ].join("\n")
              }
            ]
          }
        ],
        generationConfig: {
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            properties: {
              questions: {
                type: "ARRAY",
                items: {
                  type: "OBJECT",
                  properties: {
                    question: { type: "STRING" },
                    options: {
                      type: "ARRAY",
                      items: { type: "STRING" }
                    },
                    answer: { type: "STRING" }
                  },
                  required: ["question", "options", "answer"],
                  propertyOrdering: ["question", "options", "answer"]
                }
              }
            },
            required: ["questions"],
            propertyOrdering: ["questions"]
          }
        }
      })
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        message: data.error?.message || "Gemini question generation failed."
      });
    }

    const text = data.candidates?.[0]?.content?.parts?.map(part => part.text || "").join("") || "";
    const parsed = JSON.parse(text);
    const questions = normalizeGeneratedQuestions(parsed.questions || [], { section, chapter: topic || chapter, difficulty, quiz });

    if (!questions.length) {
      return res.status(502).json({ message: "Gemini returned no valid questions. Try again with a clearer topic." });
    }

    res.json({ questions });
  } catch (error) {
    console.error("Gemini question generation error:", error);
    res.status(500).json({ message: "Gemini question generation failed. Check server logs and API configuration." });
  }
});

function requireDatabase(req, res, next) {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      message: "Database is not connected. Check MONGODB_URI and restart the server."
    });
  }

  next();
}

const scoreSchema = new mongoose.Schema({
  name: String,
  score: Number,
  total: Number,
  accuracy: Number,
  timeTaken: Number,
  sections: mongoose.Schema.Types.Mixed,
  date: { type: Date, default: Date.now }
});

const Score = mongoose.model("Score", scoreSchema);
const LEADERBOARD_LIMIT = 5;

// Save score
app.post("/save-score", requireDatabase, async (req, res) => {
  try {
    const { name, score, total, accuracy, timeTaken, sections } = req.body;
    const savedScore = await Score.create({
      name,
      score,
      total,
      accuracy,
      timeTaken,
      sections
    });
    res.json({ message: "Saved", id: savedScore._id });
  } catch (err) {
    console.error("Save-score error:", err);
    res.status(500).json({ message: "Save failed" });
  }
});

// Get leaderboard
app.get("/leaderboard", requireDatabase, async (req, res) => {
  try {
    const data = await Score.aggregate([
      { $sort: { score: -1 } },
      {
        $group: {
          _id: "$name",
          score: { $max: "$score" }
        }
      },
      { $sort: { score: -1 } },
      { $limit: LEADERBOARD_LIMIT }
    ]);

    res.json(data.map(d => ({ name: d._id, score: d.score })));
  } catch (err) {
    console.error("Leaderboard error:", err);
    res.status(500).json({ message: "Leaderboard failed" });
  }
});

// Get scores for one user
app.get("/user/:name", requireDatabase, async (req, res) => {
  try {
    const data = await Score.find({ name: req.params.name }).sort({ date: -1 }).lean();

    if (!data.length) {
      return res.json({
        attempts: 0,
        best: 0,
        average: 0,
        lastPlayed: null,
        history: []
      });
    }

    res.json({
      attempts: data.length,
      best: Math.max(...data.map(item => item.score || 0)),
      average: Math.round(data.reduce((sum, item) => sum + (item.score || 0), 0) / data.length),
      lastPlayed: data[0].date,
      history: data.slice(0, 5).map(item => ({
        score: item.score || 0,
        total: item.total || null,
        accuracy: item.accuracy || 0,
        date: item.date
      })).reverse()
    });
  } catch (err) {
    console.error("User stats error:", err);
    res.status(500).json({ message: "User stats failed" });
  }
});

const reactBuildPath = path.join(__dirname, "quiz-react", "build");

app.use(express.static(reactBuildPath, {
  etag: false,
  lastModified: false,
  setHeaders: res => {
    res.setHeader("Cache-Control", "no-store");
  }
}));

app.use((req, res, next) => {
  if (req.method !== "GET") {
    return next();
  }

  res.setHeader("Cache-Control", "no-store");
  res.sendFile(path.join(reactBuildPath, "index.html"));
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
