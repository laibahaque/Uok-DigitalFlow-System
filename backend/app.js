// const express = require("express");
// const cors = require("cors");
// const dotenv = require("dotenv");

// const authRoutes = require("./routes/authRoutes");
// const userRoutes = require("./routes/userRoutes");
// const attendanceRoutes = require("./routes/attendanceRoute");
// const resultsRoutes = require("./routes/resultsRoutes");
// const semesterPaymentsRoutes = require("./routes/semesterPaymentsRoute");
// const requestRoutes = require("./routes/requestRoutes");
// const coursesRoutes = require("./routes/coursesRoutes");
// const notificationRoutes = require("./routes/notificationRoutes");
// dotenv.config();
// const app = express();

// app.use(cors());
// app.use(express.json());

// // Routes
// app.use("/api/auth", authRoutes);
// app.use("/api/users", userRoutes);
// app.use("/api/attendance", attendanceRoutes);
// app.use("/api/results", resultsRoutes);
// app.use("/api/semester_payments", semesterPaymentsRoutes);
// app.use("/api/requests", requestRoutes);
// app.use("/api/courses", coursesRoutes);
// app.use("/api/notifications", notificationRoutes);
// app.get("/", (req, res) => res.send("✅ Backend is running..."));

// module.exports = app;
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const attendanceRoutes = require("./routes/attendanceRoute");
const resultsRoutes = require("./routes/resultsRoutes");
const semesterPaymentsRoutes = require("./routes/semesterPaymentsRoute");
const requestRoutes = require("./routes/requestRoutes");
const coursesRoutes = require("./routes/coursesRoutes");
const notificationRoutes = require("./routes/notificationRoutes");

dotenv.config();
const app = express();

// Middleware
const allowedOrigins = (process.env.FRONTEND_URL || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

if (process.env.NODE_ENV === "production" && allowedOrigins.length === 0) {
  throw new Error("FRONTEND_URL must be set in production");
}

app.use(
  cors({
    origin: allowedOrigins.length
      ? (origin, callback) => {
          if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
          }
          return callback(new Error("Origin not allowed by CORS"));
        }
      : true,
  })
);
app.use(express.json()); // parse JSON bodies

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/results", resultsRoutes);
app.use("/api/semester_payments", semesterPaymentsRoutes);
app.use("/api/requests", requestRoutes);
app.use("/api/courses", coursesRoutes);
app.use("/api/notifications", notificationRoutes);

// Test route
app.get("/", (req, res) => res.send("✅ Backend is running..."));

module.exports = app;
