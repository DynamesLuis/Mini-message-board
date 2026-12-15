const {
  getUserByUsername,
  createUser,
  getUserById,
} = require("../models/user");

function createSession(req, res) {
  const { username } = req.body;

  try {
    const user = getUserByUsername(username);
    if (user) {
      res.status(409).json({ message: "Username already taken" });
      return;
    }

    const newUser = createUser(username);
    const { id } = newUser;

    req.session.regenerate((err) => {
      if (err) {
        res.status(500).json({ message: "Internal server error" });
        return;
      }
      req.session.userId = id;
      res.status(201).json({ message: "Session created", user: newUser });
    });
  } catch (error) {
    switch (error.message) {
      case "Username must not be empty":
      case "Username must be a string":
        res.status(400).json({ message: error.message });
        break;
      default:
        res.status(500).json({ message: "Internal server error" });
        break;
    }
  }
}

function getSession(req, res) {
  const userId = req.session.userId;
  if (!userId) {
    res.status(401).json({message: "Authentication required."});
    return;
  }
  const user = getUserById(userId);
  if (!user) {
    res.status(404).json({message: "User not found"});
    return;
  }
  res.status(200).json({user: user});
}

module.exports = {
  createSession,
  getSession
};
