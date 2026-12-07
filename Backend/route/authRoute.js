const express = require("express");

const authMiddleware = require("../middleware/authmiddleWare");

const { logIn, logOut, checkAuth } = require("../controller/authcontroller");

const router = express.Router();

router.post("/login", logIn);

router.post("/logout", logOut);

router.get("/check-auth", authMiddleware, checkAuth);

module.exports = router;
