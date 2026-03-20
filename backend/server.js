import express from "express";
import axios from "axios";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import Chat from "./models/Chat.js";
import authRoutes from "./routes/auth.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());


// middleware
app.use(express.json());
app.use(cors());

app.use("/api/auth", authRoutes);

// ✅ Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));


// ✅ API Route
app.post("/chat", async (req, res) => {
  try {
    const { message, userId } = req.body;

     if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ error: "Invalid userId" });
    }

    const aiResponse = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "openai/gpt-3.5-turbo",
        messages: [{ role: "user", content: message }]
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

    // ✅ SAVE ONLY ONCE
    await Chat.create({
      userId,
      message,
      response: reply
    });

    res.json({ reply });

  } catch (error) {
    console.error("CHAT ERROR:", error);
    res.status(500).json({ error: "Server Error" });
  }
});

// app.get("/history", async (req, res) => {
//   try {
//     const chats = await Chat.find().sort({ createdAt: 1 });
//     res.json(chats);
//   } catch (err) {
//     res.status(500).json({ error: "Failed to fetch history" });
//   }
// });

app.get("/history/:userId", async (req, res) => {
  const chats = await Chat.find({ userId: req.params.userId });
  res.json(chats);
});

// app.get("/history/:userId", async (req, res) => {
//   try {
//     const { userId } = req.params;

//     // ✅ validate userId
//     if (!mongoose.Types.ObjectId.isValid(userId)) {
//       return res.status(400).json({ error: "Invalid userId" });
//     }

//     const chats = await Chat.find({ userId }).sort({ createdAt: 1 });

//     res.json(chats);

//   } catch (err) {
//     console.error("HISTORY ERROR:", err);
//     res.status(500).json({ error: "Failed to fetch history" });
//   }
// });

// ✅ Start server
app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});