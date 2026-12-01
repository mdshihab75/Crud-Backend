const express = require("express");
const router = express.Router();

const { createUser } = require("../controllers/user.controller");

// Create User
router.post("/create", createUser);

module.exports = router;
