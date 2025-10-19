require("dotenv").config();
const express = require("express");
const { GoogleGenerativeAI } = require("@google/generative-ai");
const multer = require("multer");

const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "static")));

// Initialize Gemini AI
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });
const upload = multer();

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "static", "index.html"));
});

app.post("/generate", async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: "Request body must contain 'prompt'." });
    }

    const result = await model.generateContent(prompt);

    const response = await result.response;
    res.json({ response: response.text() });
  } catch (error) {
    console.error("Error in /generate endpoint:", error);
    res.status(500).json({ error: "Failed to generate content." });
  }
});
app.post("/generate-from-image", upload.single("image"), async (req, res) => {
  const { prompt } = req.body;
  try {
    if (!prompt) {
      return res.status(400).json({ error: "Request body must contain 'prompt'." });
    }

    const imagePart = {
      inlineData: {
        data: req.file.buffer.toString("base64"),
        mimeType: req.file.mimetype,
      },
    };
    const result = await model.generateContent([prompt, imagePart]);
    const response = await result.response;
    res.json({ response: response.text() });
  } catch (error) {
    console.error("Error in /generate-from-image endpoint:", error);
    res.status(500).json({ error: "Failed to generate content." });
  }
});
app.post("/generate-from-document", upload.single("document"), async (req, res) => {
  const { prompt } = req.body;
  try {
    if (!prompt) {
      return res.status(400).json({ error: "Request body must contain 'prompt'." });
    }

    const DocumentPart = {
      inlineData: {
        data: req.file.buffer.toString("base64"),
        mimeType: req.file.mimetype,
      },
    };
    const result = await model.generateContent([prompt, DocumentPart]);
    const response = await result.response;
    res.json({ response: response.text() });
  } catch (error) {
    console.error("Error in /generate-from-image endpoint:", error);
    res.status(500).json({ error: "Failed to generate content." });
  }
});
app.post("/generate-from-audio", upload.single("audio"), async (req, res) => {
  const { prompt } = req.body;
  try {
    if (!prompt) {
      return res.status(400).json({ error: "Request body must contain 'prompt'." });
    }

    const DocumentPart = {
      inlineData: {
        data: req.file.buffer.toString("base64"),
        mimeType: req.file.mimetype,
      },
    };
    const result = await model.generateContent([prompt, DocumentPart]);
    const response = await result.response;
    res.json({ response: response.text() });
  } catch (error) {
    console.error("Error in /generate-from-image endpoint:", error);
    res.status(500).json({ error: "Failed to generate content." });
  }
});
// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
