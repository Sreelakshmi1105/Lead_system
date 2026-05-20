


const express = require("express");

const cors = require("cors");

require("dotenv").config();

require("./config/db");

const router = require("./router/route");

const app = express();


// Middleware
app.use(cors());

app.use(express.json());


// Routes
app.use("/api/leads", router);


// Test Route
app.get("/", (req, res) => {
  res.send("Server Running");
});


// Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});