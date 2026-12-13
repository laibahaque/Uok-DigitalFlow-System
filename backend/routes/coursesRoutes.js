const express = require("express");
const router = express.Router();
const { fetchCourses } = require("../controllers/courseController");
const { verifyToken, authorizeRoles } = require("../middlewares/authMiddleware");

router.get(
  "/:userId/:semester",
  verifyToken,
  authorizeRoles("student", "faculty-admin", "university-admin"),
  fetchCourses
);


module.exports = router;
