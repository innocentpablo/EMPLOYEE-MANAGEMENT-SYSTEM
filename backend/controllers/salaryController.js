const Salary = require("../models/Salary");
const Employee = require("../models/Employee");

exports.createSalary = async (req, res) => {
  try {
    const { employeeId, month } = req.body;
    const emp = await Employee.findById(employeeId).populate("department");
    if (!emp) {
      return res.status(404).json({ message: "Employee not found" });
    }
    const gross = emp.department.grossSalary;
    const deduction = emp.department.totalDeduction;
    const net = gross - deduction;

    const sal = new Salary({
        
      grossSalary: gross,
      totalDeduction: deduction,
      netSalary: net,
      month,
      employee: emp._id,
      department: emp.department._id
    });
    await sal.save();
    return res.status(201).json(sal);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

exports.getSalaries = async (req, res) => {
  try {
    const salaries = await Salary.find().populate("employee").populate("department");
    return res.status(200).json(salaries);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

exports.updateSalary = async (req, res) => {
    
  try {
    const { month } = req.body;
    const sal = await Salary.findByIdAndUpdate(req.params.id, { month }, { new: true });
    if (!sal) {
      return res.status(404).json({ message: "Salary record not found" });
    }
    return res.status(200).json(sal);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

exports.deleteSalary = async (req, res) => {
  try {
    const sal = await Salary.findByIdAndDelete(req.params.id);
    if (!sal) {
      return res.status(404).json({ message: "Salary record not found" });
    }
    return res.status(200).json({ message: "Salary deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
