require("dotenv").config();
const express = require("express");
const cors = require("cors");
const session = require("express-session");
const bcrypt = require("bcryptjs");
const connectDB = require("./config/db");

// Models for seed data operation
const User = require("./models/User");
const Department = require("./models/Department");
const reportRoutes = require("./routes/ReportRoute");
const app = express();

connectDB();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
  secret: process.env.SESSION_SECRET || "fallback_secret",
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false, // Set true in production with HTTPS
    httpOnly: true,
    maxAge: 1000 * 60 * 60 * 24 // 1 day
  }
}));

// Route Middlewares
app.use("/api/auth", require("./routes/AuthRoute"));
app.use("/api/employees", require("./routes/EmployeeRoute"));
app.use("/api/departments", require("./routes/DepartmentRoute"));
app.use("/api/salaries", require("./routes/SalaryRoute"));
app.use("/api/reports", require("./routes/ReportRoute"));

// System Data Seeding
const seedData = async () => {
  try {
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      const hashedPassword = await bcrypt.hash("admin123", 10);
      await User.create({ username: "admin", password: hashedPassword, role: "admin" });
      console.log("Default admin account created (admin/admin123).");
    }

    const deptCount = await Department.countDocuments();
    if (deptCount === 0) {
      const defaultDepts = [
        { departmentCode: "CW", departmentName: "Carwash", grossSalary: 300000, totalDeduction: 20000 },
        { departmentCode: "ST", departmentName: "Stock", grossSalary: 200000, totalDeduction: 5000 },
        { departmentCode: "MC", departmentName: "Mechanic", grossSalary: 450000, totalDeduction: 40000 },
        { departmentCode: "ADMS", departmentName: "Administration Staff", grossSalary: 600000, totalDeduction: 70000 }
      ];
      await Department.insertMany(defaultDepts);
      console.log("Default SmartPark departments seeded successfully.");
    }
  } catch (err) {
    console.error("Data seeding error: ", err);
  }
};
seedData();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server executing structural processes on port ${PORT}`));
