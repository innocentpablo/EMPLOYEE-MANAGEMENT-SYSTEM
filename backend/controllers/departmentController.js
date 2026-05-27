const Department = require("../models/Department");

exports.createDepartment = async (req, res) => {
  try {
    const { departmentCode, departmentName, grossSalary, totalDeduction } = req.body;
    const existing = await Department.findOne({ departmentCode });
    if (existing) {
      return res.status(400).json({ message: "Department code already exists" });
    }
    const dept = new Department({ departmentCode, departmentName, grossSalary, totalDeduction });
    await dept.save();
    return res.status(201).json(dept);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

exports.getDepartments = async (req, res) => {
  try {
    const dep = await Department.find();
    return res.status(200).json(dep);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
