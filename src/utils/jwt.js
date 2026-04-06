const jwt = require("jsonwebtoken");

const SECRET = "mysecret"; //later will move to .env

const generateToken = (payload) => {

    return jwt.sign(payload, SECRET, { expiresIn: "1d" });
};

module.exports = { generateToken, SECRET };