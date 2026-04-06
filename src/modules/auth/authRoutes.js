const express = require("express");
const router = express.Router();

const authController = require("./authController");

//register route
router.post("/register", authController.register);
//login route
router.post("/login", authController.login);


module.exports = router;
