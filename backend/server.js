import express from "express";
import axios from "axios";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import Chat from "./models/Chat.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());


// ✅ Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));


// ✅ API Route
app.post("/chat", async (req, res) => {
  const userMessage = req.body.message;

  try {
    const aiResponse = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "openai/gpt-3.5-turbo",
        messages: [{ role: "user", content: userMessage }]
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    const reply =
      aiResponse.data.choices?.[0]?.message?.content ||
      "No response from AI";

    // ✅ Save to MongoDB
    const chat = new Chat({
      message: userMessage,
      response: reply
    });

    await chat.save();
    console.log("User:", userMessage);
console.log("Reply:", reply);

    res.json({ reply });

  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: "Server Error" });
  }
});

app.get("/history", async (req, res) => {
  try {
    const chats = await Chat.find().sort({ createdAt: 1 });
    res.json(chats);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch history" });
  }
});

// ✅ Start server
app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});