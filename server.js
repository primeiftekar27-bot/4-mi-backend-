

import express from "express";
import cors from "cors";
import OpenAI from "openai";

const app = express();

app.use(cors());
app.use(express.json({ limit: "5kb" }));

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.get("/", (req, res) => {
  res.send("4!MI Backend is running!");
});

app.post("/chat", async (req, res) => {
  try {
    const message = req.body.message;

    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        error: "প্রশ্ন লিখে পাঠাও।"
      });
    }

    const response = await client.responses.create({
      model: "gpt-6.2-sol",
      instructions: "তোমার নাম 4!MI। তোমার নির্মাতা MD.Iftekar!। সহজ বাংলায় উত্তর দেবে।",
      input: message
    });

    res.json({ answer: response.output_text });

  } catch (error) {
    console.error(error.message);
    res.status(500).json({
      error: "এখন উত্তর তৈরি করা যাচ্ছে না।"
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("4!MI server started!");
});
