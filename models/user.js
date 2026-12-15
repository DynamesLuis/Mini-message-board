const crypto = require("node:crypto");

const users = [];

const createUser = (username) => {
  if (typeof username !== "string") {
    throw new Error("Username must be a string");
  }

  if (!username?.trim()) {
    throw new Error("Username must not be empty");
  }

  const normalizeUsername = username.trim();

  if (isUsernameTaken(normalizeUsername)) {
    throw new Error("Username already taken");
  }

  const newUser = {
    id: crypto.randomUUID(),
    username: normalizeUsername,
  };

  users.push(newUser);
  return newUser;
};

const getUserById = (id) => {
  const userFound = users.find((user) => user.id === id);
  if (!userFound) return null;
  return userFound;
};

const isUsernameTaken = (username) => {
  return users.some((user) => user.username === username);
};

const getUserByUsername = (username) => {
  if (typeof username !== "string") {
    throw new Error("Username must be a string");
  }

  if (!username?.trim()) {
    throw new Error("Username must not be empty");
  }

  const userFound = users.find((user) => user.username === username.trim());
  if (!userFound) return null;
  return userFound;
};

module.exports = {
  createUser,
  getUserById,
  isUsernameTaken,
  getUserByUsername,
};
