const { getUserById } = require("./user");
const crypto = require("node:crypto");

const messages = [];

const createMessage = (text, userId) => {
  if (typeof text !== "string") {
    throw new Error("Text must be a string");
  }

  if (!text.trim()) {
    throw new Error("Text must not be empty");
  }

  if (text.trim().length > 500) {
    throw new Error("Text must not exceed 500 characters");
  }

  if (typeof userId !== "string") {
    throw new Error("UserId must be a string");
  }

  if (!userId.trim()) {
    throw new Error("UserId must not be empty");
  }

  const userFound = getUserById(userId);
  if (!userFound) {
    throw new Error("User not found");
  }

  const newMessage = {
    id: crypto.randomUUID(),
    text: text.trim(),
    userId: userId,
    added: new Date(),
  };

  messages.push(newMessage);
  return newMessage;
};

const getAllMessages = () => structuredClone(messages);

module.exports = {
  createMessage,
  getAllMessages,
};
