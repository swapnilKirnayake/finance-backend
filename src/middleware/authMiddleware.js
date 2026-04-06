const jwt = require("jsonwebtoken");

const { SECRET }= require("../utils/jwt"); //same as jwt.js

const verifyJWT = (req, res, next) => {
     const authHeader = req.headers.authorization;

     // check if token exists
     if(!authHeader) {
        return res.status(401).json({ message: "No token provided"});
     }

     //extract token
     const token = authHeader.split(" ")[1];

     try{
        //verify token
        const decoded = jwt.verify(token, SECRET);

        //attach user info
        req.user = decoded;

        //continue
        next();
     }catch(error){
        console.log("Verify Error : ", error.message);
        return res.status(401).json({message: "Invalid token"});  
     }
};

module.exports = { verifyJWT };
