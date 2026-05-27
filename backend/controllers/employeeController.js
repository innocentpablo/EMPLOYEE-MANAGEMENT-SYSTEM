const Employee = require("../models/Employee");

exports.createEmployee = async (req, res) => {
  try {
    const { employeeNumber, firstName, lastName, position, address, telephone, gender, hiredDate, department } = req.body;
    const existing = await Employee.findOne({ employeeNumber });
    if (existing) {
      return res.status(400).json({ message: "Employee number already exists" });
    }
    const emp = new Employee({ employeeNumber, firstName, lastName, position, address, telephone, gender, hiredDate, department });
    await emp.save();
    return res.status(201).json(emp);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

exports.getEmployees = async (req, res) => {
  try {
    const emps = await Employee.find().populate("department");
    return res.status(200).json(emps);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
