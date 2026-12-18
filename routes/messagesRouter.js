const { Router } = require("express");
const { createNewMessage } = require("../controllers/messageController");
const apiAuthMiddleware = require("../middlewares/apiAuthMiddleware");

const messagesRouter = Router();

messagesRouter.post("/", apiAuthMiddleware, createNewMessage);

module.exports = messagesRouter;
