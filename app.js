const express = require("express");
const app = express();
const path = require("path");
const port = 3000;
const indexRouter = require("./routes/indexRouter");

app.set("views", path.join(__dirname, "views", "pages"));
app.set("view engine", "ejs");

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use("/", indexRouter);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
