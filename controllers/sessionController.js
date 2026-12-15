const { getUserByUsername, createUser } = require("../models/user");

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
    req.session.userId = id;
    res.status(201).json({ message: "Session created", user: newUser });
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
