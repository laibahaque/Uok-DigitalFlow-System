const express = require("express");
const { fetchAttendance } = require("../controllers/attendanceController");
const { verifyToken, authorizeRoles } = require("../middlewares/authMiddleware");

const router = express.Router();

router.get(
  "/:departmentName",
  verifyToken,
  authorizeRoles("student", "faculty-admin", "university-admin"),
  fetchAttendance
);

module.exports = router;
