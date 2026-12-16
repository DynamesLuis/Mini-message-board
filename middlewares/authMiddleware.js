const { getUserById } = require("../models/user");

function authMiddleware(req, res, next) {
  const userId = req.session.userId;
  if (!userId) {
    res.redirect("/");
    return;
  }
  const userFound = getUserById(userId);
  if (!userFound) {
    res.redirect("/");
    return;
  }
  req.user = userFound;
  next();
}

module.exports = authMiddleware;
