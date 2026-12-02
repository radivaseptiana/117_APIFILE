const express = require("express");
const router = express.Router();
const penulisController = require("../controller/penulisController");
const komikController = require("../controller/komikController");
const genreController = require("../controller/genreController");
const authMiddleware = require("../Middleware/authMiddleware");
const uploadMiddleware = require("../Middleware/uploadMiddleware");

router.post("/register", penulisController.register);
router.post("/login", penulisController.login);

