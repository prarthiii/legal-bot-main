import mongoose from "mongoose";

// const chatSchema = new mongoose.Schema({
//   message: String,
//   response: String,
//   createdAt: { type: Date, default: Date.now }
// });


const chatSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  message: String,
  response: String,
  createdAt: { type: Date, default: Date.now }
});
export default mongoose.model("Chat", chatSchema);