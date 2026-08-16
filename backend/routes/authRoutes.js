const express = require("express");
const router = express.Router();

const passport = require("passport");
const generateToken = require("../utils/generateToken");

const {
    register,
    login,
    getProfile,
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");

// Google Login
router.get(
    "/google",
    passport.authenticate("google", {
        scope: ["profile", "email"],
    })
);

// Google Callback
router.get(
    "/google/callback",
    passport.authenticate("google", {
        session: false,
        failureRedirect: "/login",
    }),
    (req, res) => {
    const token = generateToken(req.user._id);

    res.redirect(
        `http://localhost:5173/oauth-success?token=${token}`
    );
}
);

// Register 
router.post("/register", register);

// Login
router.post("/login", login);

// Protected Profile
router.get("/profile", protect, getProfile);

module.exports = router;