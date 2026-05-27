const Employee = require("../models/Employee");
const Department = require("../models/Department");

// Dashboard statistics
exports.getDashboardStats = async (req, res) => {
  try {
    // Get employee statistics
    const totalEmployees = await Employee.countDocuments();
    
    // For active employees (assuming all employees with no end date are active)
    // If you have a status field, use that instead
    const activeEmployees = totalEmployees;
    
    // For new hires this month
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);
    
    const newHires = await Employee.countDocuments({
      hiredDate: { $gte: startOfMonth }
    });
    
    // Get department distribution with employee counts
    const departmentDistribution = await Employee.aggregate([
      {
        $group: {
          _id: "$department",
          count: { $sum: 1 }
        }
      },
      {
        $lookup: {
          from: "departments",
          localField: "_id",
          foreignField: "_id",
          as: "departmentInfo"
        }
      },
      {
        $project: {
          departmentName: { $arrayElemAt: ["$departmentInfo.departmentName", 0] },
          departmentCode: { $arrayElemAt: ["$departmentInfo.departmentCode", 0] },
          grossSalary: { $arrayElemAt: ["$departmentInfo.grossSalary", 0] },
          totalDeduction: { $arrayElemAt: ["$departmentInfo.totalDeduction", 0] },
          employeeCount: "$count"
        }
      }
    ]);
    
    // Calculate total payroll and average salary
    const departments = await Department.find();
    const totalGrossSalary = departments.reduce((sum, dept) => sum + dept.grossSalary, 0);
    const totalDeductions = departments.reduce((sum, dept) => sum + dept.totalDeduction, 0);
    const netPayroll = totalGrossSalary - totalDeductions;
    const averageSalary = totalEmployees > 0 ? Math.round(totalGrossSalary / totalEmployees) : 0;
    
    // Get gender distribution
    const genderDistribution = await Employee.aggregate([
      {
        $group: {
          _id: "$gender",
          count: { $sum: 1 }
        }
      }
    ]);
    
    // Get recent employee activities (new hires)
    const recentActivities = await Employee.find()
      .sort({ hiredDate: -1 })
      .limit(5)
      .populate('department', 'departmentName');
    
    const formattedActivities = recentActivities.map(emp => ({
      id: emp._id,
      user: `${emp.firstName} ${emp.lastName}`,
      action: `New employee joined ${emp.department?.departmentName || 'department'}`,
      time: getTimeAgo(emp.hiredDate),
      icon: "➕",
      type: "success"
    }));
    
    // Get upcoming events based on payroll dates
    const upcomingEvents = await getUpcomingEvents(departments);
    
    res.status(200).json({
      success: true,
      data: {
        totalEmployees,
        activeEmployees,
        newHires,
        totalGrossSalary,
        totalDeductions,
        netPayroll,
        averageSalary,
        departmentDistribution,
        genderDistribution,
        recentActivities: formattedActivities,
        upcomingEvents
      }
    });
  } catch (error) {
    console.error("Dashboard stats error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Helper function to get time ago
function getTimeAgo(date) {
  const seconds = Math.floor((new Date() - new Date(date)) / 1000);
  
  const intervals = {
    year: 31536000,
    month: 2592000,
    week: 604800,
    day: 86400,
    hour: 3600,
    minute: 60
  };
  
  for (const [unit, secondsInUnit] of Object.entries(intervals)) {
    const interval = Math.floor(seconds / secondsInUnit);
    if (interval >= 1) {
      return `${interval} ${unit}${interval === 1 ? '' : 's'} ago`;
    }
  }
  return 'Just now';
}

// Helper function to get upcoming events
async function getUpcomingEvents(departments) {
  const events = [];
  
  // Payroll processing event (end of month)
  const now = new Date();
  const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  const daysUntilPayroll = Math.ceil((endOfMonth - now) / (1000 * 60 * 60 * 24));
  
  events.push({
    id: 1,
    title: "Payroll Processing Deadline",
    date: endOfMonth.toLocaleDateString(),
    daysLeft: daysUntilPayroll,
    priority: daysUntilPayroll <= 3 ? "high" : daysUntilPayroll <= 7 ? "medium" : "low"
  });
  
  // Department salary reviews
  const highSalaryDepts = departments.filter(d => d.grossSalary > 10000000);
  if (highSalaryDepts.length > 0) {
    events.push({
      id: 2,
      title: "Salary Review Meeting",
      date: new Date(now.getFullYear(), now.getMonth(), 15).toLocaleDateString(),
      daysLeft: 15 - now.getDate(),
      priority: "medium"
    });
  }
  
  return events;
}

// Get all departments with statistics
exports.getDepartments = async (req, res) => {
  try {
    const departments = await Department.find().sort({ departmentName: 1 });
    
    // Get employee count per department
    const departmentsWithStats = await Promise.all(
      departments.map(async (dept) => {
        const employeeCount = await Employee.countDocuments({ department: dept._id });
        const netSalary = dept.grossSalary - dept.totalDeduction;
        
        return {
          _id: dept._id,
          departmentCode: dept.departmentCode,
          departmentName: dept.departmentName,
          grossSalary: dept.grossSalary,
          totalDeduction: dept.totalDeduction,
          netSalary: netSalary,
          employeeCount: employeeCount
        };
      })
    );
    
    res.status(200).json({ success: true, data: departmentsWithStats });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get employees by department
exports.getEmployeesByDepartment = async (req, res) => {
  try {
    const { departmentId } = req.params;
    
    const employees = await Employee.find({ department: departmentId })
      .populate('department', 'departmentName')
      .sort({ hiredDate: -1 });
    
    res.status(200).json({ success: true, data: employees });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get salary summary
exports.getSalarySummary = async (req, res) => {
  try {
    const departments = await Department.find();
    
    const summary = {
      totalGrossSalary: departments.reduce((sum, dept) => sum + dept.grossSalary, 0),
      totalDeductions: departments.reduce((sum, dept) => sum + dept.totalDeduction, 0),
      totalNetSalary: departments.reduce((sum, dept) => sum + (dept.grossSalary - dept.totalDeduction), 0),
      departments: departments.map(dept => ({
        departmentName: dept.departmentName,
        grossSalary: dept.grossSalary,
        deduction: dept.totalDeduction,
        netSalary: dept.grossSalary - dept.totalDeduction
      }))
    };
    
    res.status(200).json({ success: true, data: summary });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};