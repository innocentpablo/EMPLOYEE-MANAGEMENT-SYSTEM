const express = require("express");
const router = express.Router();
const departmentController = require("../controllers/departmentController");
const { protect } = require("../middleware/authMiddleware");

router.post("/", protect, departmentController.createDepartment);
router.get("/", protect, departmentController.getDepartments);

module.exports = router;
