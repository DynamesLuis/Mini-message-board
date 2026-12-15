const { Router } = require("express");
const { createNewUser } = require("../controllers/userController");

const usersRouter = Router();

usersRouter.post("/", createNewUser);

module.exports = usersRouter;
