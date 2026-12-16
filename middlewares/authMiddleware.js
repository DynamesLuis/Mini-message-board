const { getUserById } = require("../models/user");

function auth(req, res, next) {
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
  next();
}

module.exports = auth;
