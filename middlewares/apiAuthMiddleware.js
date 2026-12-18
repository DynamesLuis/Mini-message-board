const { getUserById } = require("../models/user");

function apiAuthMiddleware(req, res, next) {
  const userId = req.session.userId;
  if (!userId) {
    res.status(401).json({ message: "Authentication required" });
    return;
  }
  const userFound = getUserById(userId);
  if (!userFound) {
    res.status(401).json({ message: "Authentication required" });
    return;
  }
  req.user = userFound;
  next();
}

module.exports = apiAuthMiddleware;
