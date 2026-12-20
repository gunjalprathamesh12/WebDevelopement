const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const Chat = require("./models/chat");

const app = express();
const PORT = 8080;

// EJS Configuration
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// MongoDB Connection
async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
  console.log("Connected to MongoDB");
}

main().catch((err) => {
  console.error("MongoDB Connection Error:", err);
});

// Create a new chat
async function createChat() {
  try {
    const chat1 = new Chat({
      from: "John",
      to: "Jane",
      msg: "Hello Jane!",
      created_at: new Date(),
    });

    await chat1.save();
    console.log("Chat saved successfully!");
  } catch (err) {
    console.error("Error saving chat:", err);
  }
}

createChat();

// Home Route
app.get("/", (req, res) => {
  res.send("Hello, World!");
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
