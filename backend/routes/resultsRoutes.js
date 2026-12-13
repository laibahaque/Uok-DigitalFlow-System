const express = require("express");
const { fetchResults } = require("../controllers/resultsController");
const { verifyToken, authorizeRoles } = require("../middlewares/authMiddleware");

const router = express.Router();

// GET /api/results/:departmentName
router.get(
  "/:departmentName",
  verifyToken,
  authorizeRoles("student", "faculty-admin", "university-admin"),
  fetchResults
);

module.exports = router;
