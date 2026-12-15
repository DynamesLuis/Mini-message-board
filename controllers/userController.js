const { createUser } = require("../models/user.js");

function createNewUser(req, res) {
  const { username } = req.body;

  try {
    const newUser = createUser(username);
    res.status(201).json({ message: "User created", user: newUser });
  } catch (error) {
    switch (error.message) {
      case "Username must not be empty":
      case "Username must be a string":
        res.status(400).json({ message: error.message });
        break;
      case "Username already taken":
        res.status(409).json({ message: error.message });
        break;
      default:
        res.status(500).json({ message: "Internal server error" });
        break;
    }
  }
}

module.exports = {
  createNewUser,
};
