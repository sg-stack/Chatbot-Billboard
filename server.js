const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
require("dotenv").config();

const chatbotRoutes = require("./routes/chatbotRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

app.use("/api/billboard", chatbotRoutes);

app.get("/", (req, res) => {
  res.send("Billboard Chatbot API (Groq) is running!");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
