const express = require("express");
const router = express.Router();
const { chatWithBillboardBot } = require("../controllers/chatbotController");

router.post("/chat", chatWithBillboardBot);

module.exports = router;
