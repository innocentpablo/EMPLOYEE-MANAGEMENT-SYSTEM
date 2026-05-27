const mongoose = require("mongoose");

const SalarySchema = new mongoose.Schema({
  grossSalary: { type: Number, required: true },
  totalDeduction: { type: Number, required: true },
  netSalary: { type: Number, required: true },
  month: { type: String, required: true }, // Format: YYYY-MM
  employee: { type: mongoose.Schema.Types.ObjectId, ref: "Employee", required: true },
  department: { type: mongoose.Schema.Types.ObjectId, ref: "Department", required: true }
});

module.exports = mongoose.model("Salary", SalarySchema);
