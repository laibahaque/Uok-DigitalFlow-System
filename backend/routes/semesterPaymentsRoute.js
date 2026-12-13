const express = require("express");
const { fetchPaymentsByDepartment } = require("../controllers/semesterPaymentsController");
const { verifyToken, authorizeRoles } = require("../middlewares/authMiddleware");
const router = express.Router();

router.get(
  "/:departmentName",
  verifyToken,
  authorizeRoles("student", "faculty-admin", "university-admin"),
  fetchPaymentsByDepartment
);

module.exports = router;
