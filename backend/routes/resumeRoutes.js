const express = require("express");

const resumeController = require("../controllers/resumeController");
const upload = require("../middleware/uploadMiddleware")

const router = express.Router();

router.post("/analyze",  upload.single("resume"), resumeController.analyzeResume);

module.exports = router;