const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const passport = require("./config/passport");

const app = express();

connectDB();

app.use(
    cors({
        origin: "http://localhost:5173",
        credentials: true,
    })
);

app.use(express.json());

app.use(passport.initialize());

app.use("/api/auth", authRoutes);
app.use(express.static(publicDir))
const PORT = process.env.PORT || 5000;

app.get("*", (req, res) => {
    res.sendFile(path.join(publicDir, "index.html"));
});
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});