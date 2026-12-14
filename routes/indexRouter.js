const { Router } = require("express");
const { formatMessageDate } = require("../utils/dateFormatter");
const { currentUser, messages } = require("../data/data");

const indexRouter = Router();

indexRouter.get("/", (req, res) => {
  res.render("index", {errorMessage: ""});
});

indexRouter.get("/chat", (req, res) => {
  res.render("chat", { formatMessageDate, currentUser, messages });
});

module.exports = indexRouter;
