const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

const {
  downloadCertificate,
} = require("../controllers/certificateController");

// ==========================
// Download Certificate
// ==========================
router.get(
  "/:id",
  verifyToken,
  downloadCertificate
);

module.exports = router;