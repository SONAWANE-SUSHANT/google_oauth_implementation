const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
    try {
        console.log("Authorization Header:", req.headers.authorization);

        if (!req.headers.authorization) {
            return res.status(401).json({
                message: "Token not provided",
            });
        }

        const token = req.headers.authorization.split(" ")[1];

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decoded.id).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        req.user = user;

        next();
    } catch (error) {
        console.log(error);

        return res.status(401).json({
            message: "Invalid token",
        });
    }
};

module.exports = protect;