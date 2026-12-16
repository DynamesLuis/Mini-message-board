const { Router } = require("express");
const { formatMessageDate } = require("../utils/dateFormatter");
const { getAllMessages } = require("../models/message");
const { getUserById } = require("../models/user");
const authMiddleware = require("../middlewares/authMiddleware");

const indexRouter = Router();

indexRouter.get("/", (req, res) => {
  res.render("index", { errorMessage: "" });
});

indexRouter.get("/chat", authMiddleware, (req, res) => {
  const currentUser = req.user.username;
  const messages = getAllMessages().map(message => ({...message, username: getUserById(message.userId).username}));
  res.render("chat", {
    formatMessageDate,
    currentUser,
    messages,
  });
});

module.exports = indexRouter;
