const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// 🔥 ใช้ env variable (สำคัญมากตอน deploy)
const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

// Schema
const Poem = mongoose.model("Poem", {
  title: String,
  poet: String,
  period: String,
  theme: String,
  content: String
});

// Routes
app.get("/poems", async (req, res) => {
  const data = await Poem.find();
  res.json(data);
});

app.post("/poems", async (req, res) => {
  try {
    await new Poem(req.body).save();
    res.json({ message: "เพิ่มสำเร็จ" });
  } catch (err) {
    res.status(500).json({ message: "error" });
  }
});

app.delete("/poems/:id", async (req, res) => {
  await Poem.findByIdAndDelete(req.params.id);
  res.json({ message: "ลบสำเร็จ" });
});

// 🔥 ใช้ PORT ของ Render
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running on port " + PORT));