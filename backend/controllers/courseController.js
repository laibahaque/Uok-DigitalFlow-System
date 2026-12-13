const { getCoursesByUserAndSemester } = require("../models/Courses");

const fetchCourses = async (req, res) => {
  try {
    const { userId, semester } = req.params;
    if (
      req.user.role === "student" &&
      Number(userId) !== Number(req.user.id)
    ) {
      return res.status(403).json({ message: "Cannot access another student's courses" });
    }
    const courses = await getCoursesByUserAndSemester(userId, semester);
    res.json(courses);
  } catch (error) {
    console.error("❌ Error fetching courses:", error);
    res.status(500).json({ message: "Error fetching courses" });
  }
};

module.exports = { fetchCourses };
