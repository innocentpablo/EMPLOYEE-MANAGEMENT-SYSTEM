const Salary = require("../models/Salary");

exports.getMonthlyReport = async (req, res) => {
  try {
    const { month } = req.query;

    if (!month) {
      return res.status(400).json({ message: "Month is required" });
    }

    const reports = await Salary.find({ month: month })
      .populate("employee")
      .populate("department");

    res.status(200).json(reports);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};