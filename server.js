const express = require("express");
const dotenv = require("dotenv");

const app = express();

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
    res.send("Docker + Railway is working!");
});

app.get("/health", (req, res) => {
    res.json({
        status: "OK",
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});