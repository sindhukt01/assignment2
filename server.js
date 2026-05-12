const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

const connectDB = require("./config/db");

dotenv.config();


// Connect Database
connectDB();

const app = express();


// Middleware
app.use(express.json());
app.use(cors());


// Routes
app.use("/api/auth", require("./routes/authRoutes"));


// Home Route
app.get("/", (req, res) => {
    res.send("Server Running");
});


// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);
});
console.log("MONGO_URI:", process.env.MONGO_URI);