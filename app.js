require("dotenv").config();

const dns = require("dns");
dns.setServers(["1.1.1.1", "8.8.8.8"]);

const express = require("express");
const userRoutes = require("./routers/user.routes");
const dbconnect = require("./config/db");

const app = express();

// Middleware
app.use(express.json());

// Database Connection
dbconnect();

// User Routes
app.use("/api/users", userRoutes);

module.exports = app;
