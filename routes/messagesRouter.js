const { Router } = require("express");
const {
  createNewMessage,
  getNewMessages,
} = require("../controllers/messageController");
const apiAuthMiddleware = require("../middlewares/apiAuthMiddleware");

const messagesRouter = Router();

messagesRouter.post("/", apiAuthMiddleware, createNewMessage);
messagesRouter.get("/", apiAuthMiddleware, getNewMessages);

module.exports = messagesRouter;
