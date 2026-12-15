const {Router} = require("express");
const {createSession, getSession} = require("../controllers/sessionController");

const sessionsRouter = Router();

sessionsRouter.post("/", createSession);
sessionsRouter.get("/", getSession);

module.exports = sessionsRouter;