const express = require("express");
const router = express.Router();
const employeeController = require("../controllers/employeeController");
const { protect } = require("../middleware/authMiddleware");

router.post("/", protect, employeeController.createEmployee);
router.get("/", protect, employeeController.getEmployees);

module.exports = router;
