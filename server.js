// Mark Levi V. Canales

// import dotenv and other modules
require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express(); // <-- Added this line
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
    res.status(200).json({
        status: "OK",
        message: "SIA Mark Levi V. Canales Middleware Operational",
        timestamp: new Date().toISOString(),
    });
});

app.listen(PORT, () => 
    console.log(`Mark Levi V. Canales's Server running on Port ${PORT}`)
);