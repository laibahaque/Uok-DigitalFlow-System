const app = require("./app");

// 1) IMPORT THE FUNCTION
const { autoCompleteOldRequests } = require("./models/Requests");

// 2) START THE AUTO CHECKER (runs every 10 seconds)
setInterval(async () => {
  try {
    await autoCompleteOldRequests();
  } catch (err) {
    console.error("Auto complete error:", err.message);
  }
}, 10000); // 10 seconds interval

// 3) START SERVER
const PORT = process.env.PORT || 5000;

if (process.env.NODE_ENV === "production") {
  const required = ["JWT_SECRET", "DB_HOST", "DB_USER", "DB_PASSWORD", "DB_NAME"];
  const missing = required.filter((name) => !process.env[name]);
  if (missing.length) {
    throw new Error(`Missing required environment variables: ${missing.join(", ")}`);
  }
}

app.listen(PORT, () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`)
);
