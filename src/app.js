const express = require("express");

const authRoutes = require("./modules/auth/authRoutes")
const recordRoutes = require("./modules/record/recordRoutes");
const dashboardController = require("./modules/dashboard/dashboardController");
const { verifyJWT } = require("./middleware/authMiddleware");
const { allowedRoles } = require("./middleware/rbacMiddleware");
const app = express();

app.use(express.json());
app.use("/auth", authRoutes);
app.use("/records", recordRoutes);

app.get("/dashboard", verifyJWT, dashboardController.getSummary);

//admin route
app.get("/admin", verifyJWT, allowedRoles("ADMIN"), (req, res) => {
    res.json({message: "Admin Access granted"});
});

//analytics route
app.get("/analytics", verifyJWT, allowedRoles("ADMIN", "ANALYST"),(req, res) =>
{
res.json({message: "Analytics view access"});
});


/////////////////////////////////////////////////////
// greet route                                    ///
app.get("/greet", (req, res) => {                 ///
res.json({ message: "Welcome"});                  ///
});                                               ///
                                                  ///
//protected route                                 ///
app.get("/protected", verifyJWT, (req, res) => {  ///
    res.json({                                    ///
        message: "You are authenticated",         ///
        user: req.user,                           ///
    });                                           ///
});                                               ///
/////////////////////////////////////////////////////


module.exports = app;