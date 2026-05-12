const express = require("express");

const router = express.Router();

const {
    register,
    login
} = require("../controllers/authController");

const authMiddleware = require("../middleware/authMiddleware");

const roleMiddleware = require("../middleware/roleMiddleware");


// REGISTER ROUTE
router.post("/register", register);


// LOGIN ROUTE
router.post("/login", login);


// STUDENT PROFILE ROUTE
router.get(
    "/profile",
    authMiddleware,
    (req, res) => {

        res.json({
            message: "Welcome Student",
            user: req.user
        });
    }
);


// ADMIN ROUTE
router.get(
    "/admin",
    authMiddleware,
    roleMiddleware("admin"),
    (req, res) => {

        res.json({
            message: "Welcome Admin"
        });
    }
);

module.exports = router;