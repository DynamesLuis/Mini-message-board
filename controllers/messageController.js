const { createMessage } = require("../models/message");

function createNewMessage(req, res) {
  const { text } = req.body;
  const userI = req.user.id;
  try {
    const message = createMessage(text, userI);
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

module.exports = {
  createNewMessage,
};
