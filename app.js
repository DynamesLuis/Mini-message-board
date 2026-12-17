const express = require("express");
const session = require("express-session");
const app = express();
const path = require("path");
const port = 3000;
const indexRouter = require("./routes/indexRouter");
const usersRouter = require("./routes/usersRouter");
const sessionsRouter = require("./routes/sessionsRouter");
const messagesRouter = require("./routes/messagesRouter");

app.set("views", path.join(__dirname, "views", "pages"));
app.set("view engine", "ejs");

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(
  session({
    secret: "mi_super-secret-key",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
    }
  }),
);

app.use("/", indexRouter);
app.use("/users", usersRouter);
app.use("/sessions", sessionsRouter);
app.use("/messages", messagesRouter);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
