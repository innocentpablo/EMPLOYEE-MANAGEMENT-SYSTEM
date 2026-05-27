const express = require("express");
const router = express.Router();
const salaryController = require("../controllers/salaryController");
const { protect } = require("../middleware/authMiddleware");

router.post("/", protect, salaryController.createSalary);
router.get("/", protect, salaryController.getSalaries);
router.put("/:id", protect, salaryController.updateSalary);
router.delete("/:id", protect, salaryController.deleteSalary);

module.exports = router;
