const {
  createMessage,
  getAllMessages,
  getMessagesAfterId,
} = require("../models/message");
const { getUserById } = require("../models/user");

function createNewMessage(req, res) {
  const { text } = req.body;
  const userId = req.user.id;
  try {
    const message = createMessage(text, userId);
    const newMessage = { ...message, username: req.user.username };
    res
      .status(201)
      .json({ message: "Message created", newMessage: newMessage });
  } catch (error) {
    switch (error.message) {
      case "Text must be a string":
      case "Text must not be empty":
      case "UserId must be a string":
      case "UserId must not be empty":
      case "Text must not exceed 500 characters":
        res.status(400).json({ message: error.message });
        break;
      case "User not found":
        res.status(404).json({ message: error.message });
        break;
      default:
        res.status(500).json({ message: "Internal server error" });
        break;
    }
  }
}

function getNewMessages(req, res) {
  let messages;
  const lastMessageId = req.query.lastMessageId;

  try {
    if (lastMessageId) {
      messages = getMessagesAfterId(lastMessageId);
    } else {
      messages = getAllMessages();
    }
    messages = messages.map((message) => ({
      ...message,
      username: getUserById(message.userId).username,
    }));

    res.status(200).json({ messages });
  } catch (error) {
    if (error.message === "lastMessageId does not exist") {
      res.status(404).json({ message: error.message });
    } else {
      res.status(500).json({ message: "Internal server error" });
    }
  }
}

module.exports = {
  createNewMessage,
  getNewMessages
};
