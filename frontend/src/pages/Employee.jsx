import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { getEmployeesAPI, createEmployeeAPI } from "../api/employee";
import { getDepartmentsAPI } from "../api/department";

const Employee = () => {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [hoveredRow, setHoveredRow] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchValidation, setSearchValidation] = useState({ isValid: true, message: "" });
  const [departmentSearch, setDepartmentSearch] = useState("");
  const [showDepartmentDropdown, setShowDepartmentDropdown] = useState(false);
  
  const [formData, setFormData] = useState({
    employeeNumber: "", firstName: "", lastName: "", position: "",
    address: "", telephone: "", gender: "Male", hiredDate: "", department: ""
  });

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth <= 480;
  const isTablet = windowWidth > 480 && windowWidth <= 768;
  const isDesktop = windowWidth > 768;

  const loadData = async () => {
    try {
      setLoading(true);
      const eRes = await getEmployeesAPI();
      const dRes = await getDepartmentsAPI();
      setEmployees(eRes.data);
      setDepartments(dRes.data);
    } catch (err) { 
      console.error(err);
      setError("Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);
    try {
      await createEmployeeAPI(formData);
      setFormData({ employeeNumber: "", firstName: "", lastName: "", position: "", address: "", telephone: "", gender: "Male", hiredDate: "", department: "" });
      setSuccess("Employee registered successfully!");
      setShowForm(false);
      loadData();
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) { 
      setError(err.response?.data?.message || "Registry transaction rejected."); 
      setTimeout(() => setError(""), 3000);
    } finally {
      setLoading(false);
    }
  };

  // Validate search input - ONLY LETTERS AND NUMBERS
  const validateSearch = (value) => {
    if (value.length > 0) {
      // Only allow letters (A-Z, a-z) and numbers (0-9)
      const regex = /^[A-Za-z0-9]*$/;
      if (!regex.test(value)) {
        setSearchValidation({
          isValid: false,
          message: "❌ Only letters (A-Z) and numbers (0-9) are allowed. No spaces or special characters."
        });
        return false;
      }
      if (value.length > 50) {
        setSearchValidation({
          isValid: false,
          message: "❌ Search term too long (maximum 50 characters)"
        });
        return false;
      }
      if (value.length > 0 && value.length < 2) {
        setSearchValidation({
          isValid: true,
          message: "💡 Type at least 2 characters for better results"
        });
        return true;
      }
    }
    setSearchValidation({ isValid: true, message: "" });
    return true;
  };

  // Handle search input change with validation
  const handleSearchChange = (e) => {
    const value = e.target.value;
    // Remove any non-alphanumeric characters in real-time
    const cleanedValue = value.replace(/[^A-Za-z0-9]/g, '');
    if (validateSearch(cleanedValue)) {
      setSearchTerm(cleanedValue);
    }
  };

  const clearSearch = () => {
    setSearchTerm("");
    setSearchValidation({ isValid: true, message: "" });
  };

  // Filter departments based on search
  const filteredDepartments = departments.filter(dept => {
    const matchesSearch = departmentSearch === "" || 
      dept.departmentName.toLowerCase().includes(departmentSearch.toLowerCase()) ||
      dept.departmentCode.toLowerCase().includes(departmentSearch.toLowerCase());
    return matchesSearch;
  });

  // Filter employees based on search and department
  const filteredEmployees = employees.filter(emp => {
    const matchesSearch = searchTerm === "" || 
      `${emp.firstName} ${emp.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.employeeNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.position.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = selectedDepartment === "" || emp.department?._id === selectedDepartment;
    return matchesSearch && matchesDepartment;
  });

  // Get selected department name
  const getSelectedDepartmentName = () => {
    const dept = departments.find(d => d._id === formData.department);
    return dept ? `${dept.departmentCode} - ${dept.departmentName}` : "Select Department";
  };

  // Calculate statistics
  const totalEmployees = employees.length;
  const activeEmployees = employees.filter(emp => emp.status !== "terminated").length;
  const departmentsCount = new Set(employees.map(emp => emp.department?._id).filter(Boolean)).size;

  // Add animation keyframes
  useEffect(() => {
    const styleSheet = document.createElement("style");
    styleSheet.textContent = `
      @keyframes fadeInUp {
        from { opacity: 0; transform: translateY(30px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
      @keyframes slideInLeft { from { opacity: 0; transform: translateX(-30px); } to { opacity: 1; transform: translateX(0); } }
      @keyframes slideInRight { from { opacity: 0; transform: translateX(30px); } to { opacity: 1; transform: translateX(0); } }
      @keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }
      @keyframes shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
      
      .fade-in-up { animation: fadeInUp 0.5s ease-out forwards; }
      .slide-in-right { animation: slideInRight 0.4s ease-out forwards; }
      .slide-in-left { animation: slideInLeft 0.3s ease-out forwards; }
      .pulse-hover:hover { animation: pulse 0.3s ease-in-out; }
      .shake-animation { animation: shake 0.3s ease-in-out; }
      .table-row { transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
      .table-row:hover { background: rgba(249, 115, 22, 0.08); transform: translateX(5px); }
      .stat-card { transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); cursor: pointer; }
      .stat-card:hover { transform: translateY(-5px); box-shadow: 0 8px 25px rgba(0,0,0,0.1); }
      .department-option:hover { background: rgba(249, 115, 22, 0.1); transform: translateX(5px); }
      
      @media (max-width: 768px) {
        .table-row:active { transform: scale(0.99); }
        .stat-card:active { transform: scale(0.98); }
      }
    `;
    document.head.appendChild(styleSheet);
    return () => document.head.removeChild(styleSheet);
  }, []);

  // Responsive styles
  const getResponsiveStyles = () => ({
    appContainer: {
      minHeight: "100vh",
      background: "#ffffff",
      overflowX: "hidden",
      width: "100%",
    },
    mainContent: {
      padding: isMobile ? "1rem" : isTablet ? "1.5rem" : "2rem",
      maxWidth: "1400px",
      margin: "0 auto",
      width: "100%",
      boxSizing: "border-box",
    },
    header: {
      marginBottom: "2rem",
    },
    title: {
      fontSize: isMobile ? "1.5rem" : isTablet ? "2rem" : "2.5rem",
      fontWeight: "800",
      color: "#1e3a8a",
      marginBottom: "0.5rem",
      textAlign: isMobile ? "center" : "left",
    },
    subtitle: {
      color: "#64748b",
      fontSize: isMobile ? "0.8rem" : "0.9rem",
      textAlign: isMobile ? "center" : "left",
    },
    addButton: {
      background: "linear-gradient(135deg, #f97316, #ea580c)",
      border: "none",
      padding: isMobile ? "0.75rem 1rem" : "0.75rem 1.5rem",
      borderRadius: "12px",
      color: "#ffffff",
      fontWeight: "600",
      cursor: "pointer",
      fontSize: isMobile ? "0.8rem" : "0.9rem",
      display: "flex",
      alignItems: "center",
      justifyContent: isMobile ? "center" : "flex-start",
      gap: "0.5rem",
      transition: "all 0.3s ease",
      width: isMobile ? "100%" : "auto",
      boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
    },
    statsCards: {
      display: "grid",
      gridTemplateColumns: isMobile ? "1fr" : isTablet ? "repeat(2, 1fr)" : "repeat(4, 1fr)",
      gap: "1rem",
      marginTop: "1.5rem",
      marginBottom: "2rem",
    },
    statCard: {
      background: "linear-gradient(135deg, #fff7ed, #ffedd5)",
      borderRadius: "16px",
      padding: "1rem",
      border: "1px solid #fed7aa",
      textAlign: "center",
      boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
      transition: "all 0.3s ease",
      cursor: "pointer",
    },
    statLabel: {
      color: "#c2410c",
      fontSize: isMobile ? "0.65rem" : "0.7rem",
      textTransform: "uppercase",
      letterSpacing: "1px",
      marginBottom: "0.5rem",
      fontWeight: "600",
    },
    statValue: {
      color: "#9a3412",
      fontSize: isMobile ? "1rem" : isTablet ? "1.3rem" : "1.5rem",
      fontWeight: "700",
      wordBreak: "break-word",
    },
    statSub: {
      color: "#ea580c",
      fontSize: "0.65rem",
      marginTop: "0.25rem",
    },
    modalOverlay: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: "rgba(0,0,0,0.5)",
      backdropFilter: "blur(5px)",
      zIndex: 1000,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "1rem",
    },
    formContainer: {
      background: "#ffffff",
      borderRadius: "20px",
      padding: isMobile ? "1.5rem" : "2rem",
      width: "100%",
      maxWidth: isMobile ? "95%" : isTablet ? "90%" : "600px",
      maxHeight: "90vh",
      overflowY: "auto",
      border: "1px solid #fed7aa",
      boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
    },
    formTitle: {
      fontSize: isMobile ? "1.2rem" : "1.5rem",
      fontWeight: "700",
      color: "#1e3a8a",
      marginBottom: "1.5rem",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: "1rem",
    },
    closeBtn: {
      background: "rgba(239, 68, 68, 0.1)",
      border: "none",
      color: "#ef4444",
      fontSize: "1.2rem",
      cursor: "pointer",
      width: "32px",
      height: "32px",
      borderRadius: "8px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      transition: "all 0.3s ease",
    },
    formGroup: {
      marginBottom: "1rem",
    },
    label: {
      display: "block",
      color: "#c2410c",
      fontSize: "0.75rem",
      textTransform: "uppercase",
      letterSpacing: "1px",
      marginBottom: "0.5rem",
      fontWeight: "600",
    },
    input: {
      width: "100%",
      padding: "0.75rem",
      background: "#fef3c7",
      border: "1px solid #fed7aa",
      borderRadius: "10px",
      color: "#1e3a8a",
      fontSize: isMobile ? "0.85rem" : "0.9rem",
      transition: "all 0.3s ease",
      boxSizing: "border-box",
    },
    select: {
      width: "100%",
      padding: "0.75rem",
      background: "#fef3c7",
      border: "1px solid #fed7aa",
      borderRadius: "10px",
      color: "#1e3a8a",
      fontSize: isMobile ? "0.85rem" : "0.9rem",
      cursor: "pointer",
    },
    // Enhanced Department Selector Styles
    departmentSelector: {
      position: "relative",
      width: "100%",
    },
    departmentSelectButton: {
      width: "100%",
      padding: "0.75rem",
      background: "#fef3c7",
      border: "1px solid #fed7aa",
      borderRadius: "10px",
      color: "#1e3a8a",
      fontSize: isMobile ? "0.85rem" : "0.9rem",
      cursor: "pointer",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      transition: "all 0.3s ease",
    },
    departmentDropdown: {
      position: "absolute",
      top: "100%",
      left: 0,
      right: 0,
      background: "#ffffff",
      border: "1px solid #fed7aa",
      borderRadius: "10px",
      marginTop: "0.25rem",
      maxHeight: "250px",
      overflowY: "auto",
      zIndex: 100,
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    },
    departmentSearchInput: {
      width: "100%",
      padding: "0.5rem",
      border: "none",
      borderBottom: "1px solid #fed7aa",
      background: "#fff7ed",
      color: "#1e3a8a",
      fontSize: "0.85rem",
      outline: "none",
    },
    departmentOption: {
      padding: "0.75rem",
      cursor: "pointer",
      transition: "all 0.3s ease",
      borderBottom: "1px solid #f1f5f9",
    },
    departmentCode: {
      fontSize: "0.7rem",
      color: "#ea580c",
      fontWeight: "600",
    },
    departmentName: {
      fontSize: "0.85rem",
      color: "#1e3a8a",
    },
    noDepartment: {
      padding: "0.75rem",
      textAlign: "center",
      color: "#94a3b8",
    },
    submitBtn: {
      width: "100%",
      padding: "0.75rem",
      background: "linear-gradient(135deg, #f97316, #ea580c)",
      border: "none",
      borderRadius: "10px",
      color: "#ffffff",
      fontWeight: "700",
      fontSize: "0.9rem",
      cursor: "pointer",
      marginTop: "1rem",
      transition: "all 0.3s ease",
      opacity: loading ? 0.7 : 1,
    },
    tablePanel: {
      background: "#ffffff",
      borderRadius: "20px",
      padding: isMobile ? "1rem" : "1.5rem",
      border: "1px solid #fed7aa",
      marginTop: "2rem",
      boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
    },
    tableHeader: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: "1rem",
      marginBottom: "1.5rem",
      flexDirection: isMobile ? "column" : "row",
    },
    searchBox: {
      flex: 1,
      minWidth: isMobile ? "100%" : "250px",
      display: "flex",
      gap: "0.5rem",
      flexWrap: "wrap",
      width: isMobile ? "100%" : "auto",
    },
    searchInputWrapper: {
      flex: 1,
      position: "relative",
      minWidth: isMobile ? "100%" : "200px",
    },
    searchInput: {
      width: "100%",
      padding: "0.6rem 2rem 0.6rem 1rem",
      background: searchValidation.isValid ? "#fef3c7" : "#fef2f2",
      border: `1px solid ${searchValidation.isValid ? "#fed7aa" : "#dc2626"}`,
      borderRadius: "10px",
      color: "#1e3a8a",
      fontSize: isMobile ? "0.8rem" : "0.85rem",
      transition: "all 0.3s ease",
      fontFamily: "monospace",
    },
    filterSelect: {
      padding: "0.6rem 1rem",
      background: "#fef3c7",
      border: "1px solid #fed7aa",
      borderRadius: "10px",
      color: "#1e3a8a",
      fontSize: isMobile ? "0.8rem" : "0.85rem",
      cursor: "pointer",
      width: isMobile ? "100%" : "auto",
    },
    stats: {
      color: "#c2410c",
      fontSize: "0.8rem",
      textAlign: isMobile ? "center" : "right",
    },
    tableWrapper: {
      overflowX: "auto",
      marginTop: "1rem",
      WebkitOverflowScrolling: "touch",
    },
    table: {
      width: "100%",
      borderCollapse: "collapse",
      minWidth: isMobile ? "500px" : "auto",
    },
    th: {
      padding: isMobile ? "0.75rem" : "1rem",
      textAlign: "left",
      color: "#c2410c",
      fontSize: isMobile ? "0.7rem" : "0.75rem",
      textTransform: "uppercase",
      letterSpacing: "1px",
      borderBottom: "1px solid #fed7aa",
      background: "#fff7ed",
    },
    td: {
      padding: isMobile ? "0.75rem" : "1rem",
      color: "#334155",
      fontSize: isMobile ? "0.75rem" : "0.85rem",
      borderBottom: "1px solid #f1f5f9",
    },
    badge: {
      display: "inline-block",
      padding: "0.25rem 0.75rem",
      borderRadius: "20px",
      fontSize: isMobile ? "0.65rem" : "0.7rem",
      fontWeight: "600",
      background: "rgba(249, 115, 22, 0.15)",
      color: "#ea580c",
      whiteSpace: "nowrap",
    },
    emptyState: {
      textAlign: "center",
      padding: isMobile ? "2rem" : "3rem",
      color: "#94a3b8",
    },
    successMsg: {
      background: "rgba(16, 185, 129, 0.1)",
      border: "1px solid rgba(16, 185, 129, 0.3)",
      color: "#059669",
      padding: "0.75rem",
      borderRadius: "10px",
      marginBottom: "1rem",
      fontSize: "0.85rem",
    },
    errorMsg: {
      background: "rgba(239, 68, 68, 0.1)",
      border: "1px solid rgba(239, 68, 68, 0.3)",
      color: "#dc2626",
      padding: "0.75rem",
      borderRadius: "10px",
      marginBottom: "1rem",
      fontSize: "0.85rem",
    },
    validationHint: {
      fontSize: "0.7rem",
      color: "#64748b",
      marginTop: "0.25rem",
    },
    validationError: {
      fontSize: "0.7rem",
      color: "#dc2626",
      marginTop: "0.25rem",
      display: "flex",
      alignItems: "center",
      gap: "0.25rem",
    },
    clearButton: {
      position: "absolute",
      right: "8px",
      top: "50%",
      transform: "translateY(-50%)",
      background: "none",
      border: "none",
      cursor: "pointer",
      fontSize: "1rem",
      color: "#94a3b8",
      padding: "0",
      width: "20px",
      height: "20px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: "50%",
      transition: "all 0.3s ease",
    },
    loadingState: {
      textAlign: "center",
      padding: "3rem",
      color: "#c2410c",
    },
    allowedCharsHint: {
      fontSize: "0.65rem",
      color: "#64748b",
      marginTop: "0.25rem",
      display: "flex",
      alignItems: "center",
      gap: "0.5rem",
      flexWrap: "wrap",
    },
    allowedBadge: {
      background: "#fef3c7",
      padding: "0.2rem 0.5rem",
      borderRadius: "4px",
      fontSize: "0.6rem",
      color: "#c2410c",
    },
  });

  const styles = getResponsiveStyles();

  if (loading && employees.length === 0) {
    return (
      <div style={styles.appContainer}>
        <Navbar />
        <main style={styles.mainContent}>
          <div style={styles.loadingState}>Loading employees...</div>
        </main>
      </div>
    );
  }

  return (
    <div style={styles.appContainer}>
      <Navbar />
      <main style={styles.mainContent}>
        {/* Header */}
        <div className="fade-in-up" style={styles.header}>
          <div style={styles.title}>Employee Management</div>
          <div style={styles.subtitle}>Manage your workforce efficiently</div>
        </div>

        {/* Statistics Cards */}
        <div className="fade-in-up" style={styles.statsCards}>
          <div className="stat-card" style={styles.statCard}>
            <div style={styles.statLabel}>Total Employees</div>
            <div style={styles.statValue}>{totalEmployees}</div>
            <div style={styles.statSub}>Active Staff</div>
          </div>
          <div className="stat-card" style={styles.statCard}>
            <div style={styles.statLabel}>Active Workforce</div>
            <div style={styles.statValue}>{activeEmployees}</div>
            <div style={styles.statSub}>Currently Working</div>
          </div>
          <div className="stat-card" style={styles.statCard}>
            <div style={styles.statLabel}>Departments</div>
            <div style={styles.statValue}>{departmentsCount}</div>
            <div style={styles.statSub}>Active Units</div>
          </div>
          <div className="stat-card" style={styles.statCard}>
            <div style={styles.statLabel}>New Hires</div>
            <div style={styles.statValue}>+{filteredEmployees.filter(e => new Date(e.hiredDate).getMonth() === new Date().getMonth()).length}</div>
            <div style={styles.statSub}>This Month</div>
          </div>
        </div>

        {/* Add Button */}
        <button 
          className="pulse-hover"
          style={styles.addButton}
          onMouseEnter={(e) => {
            e.target.style.transform = "translateY(-2px)";
            e.target.style.boxShadow = "0 4px 12px rgba(249, 115, 22, 0.3)";
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = "translateY(0)";
            e.target.style.boxShadow = "0 2px 4px rgba(0,0,0,0.1)";
          }}
          onClick={() => setShowForm(true)}
          disabled={loading}
        >
          <span>➕</span> Add New Employee
        </button>

        {/* Form Modal with Enhanced Department Selector */}
        {showForm && (
          <div style={styles.modalOverlay} onClick={() => !loading && setShowForm(false)}>
            <div className="slide-in-right" style={styles.formContainer} onClick={(e) => e.stopPropagation()}>
              <div style={styles.formTitle}>
                <span>Register New Employee</span>
                <button 
                  className="pulse-hover"
                  style={styles.closeBtn} 
                  onClick={() => setShowForm(false)} 
                  disabled={loading}
                >
                  ✕
                </button>
              </div>
              {error && <div className="slide-in-left" style={styles.errorMsg}>{error}</div>}
              {success && <div className="slide-in-left" style={styles.successMsg}>{success}</div>}
              <form onSubmit={handleSubmit}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>ID Code</label>
                  <input 
                    type="text" 
                    style={styles.input}
                    value={formData.employeeNumber} 
                    onChange={(e) => setFormData({...formData, employeeNumber: e.target.value})} 
                    required 
                    placeholder="EMP001"
                    disabled={loading}
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>First Name</label>
                  <input 
                    type="text" 
                    style={styles.input}
                    value={formData.firstName} 
                    onChange={(e) => setFormData({...formData, firstName: e.target.value})} 
                    required 
                    disabled={loading}
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Last Name</label>
                  <input 
                    type="text" 
                    style={styles.input}
                    value={formData.lastName} 
                    onChange={(e) => setFormData({...formData, lastName: e.target.value})} 
                    required 
                    disabled={loading}
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Role Designation</label>
                  <input 
                    type="text" 
                    style={styles.input}
                    value={formData.position} 
                    onChange={(e) => setFormData({...formData, position: e.target.value})} 
                    required 
                    placeholder="Manager"
                    disabled={loading}
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Address</label>
                  <input 
                    type="text" 
                    style={styles.input}
                    value={formData.address} 
                    onChange={(e) => setFormData({...formData, address: e.target.value})} 
                    required 
                    disabled={loading}
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Telephone</label>
                  <input 
                    type="tel" 
                    style={styles.input}
                    value={formData.telephone} 
                    onChange={(e) => setFormData({...formData, telephone: e.target.value})} 
                    required 
                    disabled={loading}
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Gender</label>
                  <select 
                    style={styles.select}
                    value={formData.gender} 
                    onChange={(e) => setFormData({...formData, gender: e.target.value})}
                    disabled={loading}
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Hired Date</label>
                  <input 
                    type="date" 
                    style={styles.input}
                    value={formData.hiredDate} 
                    onChange={(e) => setFormData({...formData, hiredDate: e.target.value})} 
                    required 
                    disabled={loading}
                  />
                </div>
                
                {/* Enhanced Department Selector */}
                <div style={styles.formGroup}>
                  <label style={styles.label}>Department Unit *</label>
                  <div style={styles.departmentSelector}>
                    <div 
                      style={styles.departmentSelectButton}
                      onClick={() => setShowDepartmentDropdown(!showDepartmentDropdown)}
                    >
                      <span>{getSelectedDepartmentName()}</span>
                      <span>▼</span>
                    </div>
                    {showDepartmentDropdown && (
                      <div style={styles.departmentDropdown}>
                        <input
                          type="text"
                          placeholder="🔍 Search department..."
                          style={styles.departmentSearchInput}
                          value={departmentSearch}
                          onChange={(e) => setDepartmentSearch(e.target.value)}
                          autoFocus
                        />
                        {filteredDepartments.length > 0 ? (
                          filteredDepartments.map((dept) => (
                            <div
                              key={dept._id}
                              className="department-option"
                              style={styles.departmentOption}
                              onClick={() => {
                                setFormData({...formData, department: dept._id});
                                setShowDepartmentDropdown(false);
                                setDepartmentSearch("");
                              }}
                            >
                              <div style={styles.departmentCode}>{dept.departmentCode}</div>
                              <div style={styles.departmentName}>{dept.departmentName}</div>
                            </div>
                          ))
                        ) : (
                          <div style={styles.noDepartment}>
                            No departments found. Please add a department first.
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
                
                <button 
                  type="submit" 
                  className="pulse-hover"
                  style={styles.submitBtn}
                  disabled={loading}
                >
                  {loading ? "Processing..." : "Save Profile"}
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Employee Table */}
        <div className="fade-in-up" style={styles.tablePanel}>
          <div style={styles.tableHeader}>
            <div style={styles.searchBox}>
              <div style={styles.searchInputWrapper}>
                <input
                  type="text"
                  placeholder="🔍 Search by name, ID, or position..."
                  style={styles.searchInput}
                  value={searchTerm}
                  onChange={handleSearchChange}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#f97316";
                    e.target.style.boxShadow = "0 0 0 2px rgba(249, 115, 22, 0.2)";
                  }}
                  onBlur={(e) => {
                    if (searchValidation.isValid) {
                      e.target.style.borderColor = "#fed7aa";
                    }
                    e.target.style.boxShadow = "none";
                  }}
                />
                {searchTerm && (
                  <button 
                    style={styles.clearButton} 
                    onClick={clearSearch}
                    onMouseEnter={(e) => e.target.style.color = "#dc2626"}
                    onMouseLeave={(e) => e.target.style.color = "#94a3b8"}
                  >
                    ✕
                  </button>
                )}
              </div>
              <select
                style={styles.filterSelect}
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
              >
                <option value="">All Departments</option>
                {departments.map((d) => (
                  <option key={d._id} value={d._id}>{d.departmentCode} - {d.departmentName}</option>
                ))}
              </select>
            </div>
            <div style={styles.stats}>
              📊 {filteredEmployees.length} / {employees.length} employees
            </div>
          </div>
          
          {/* Allowed characters hint */}
          <div style={styles.allowedCharsHint}>
            <span>🔍 Search tips:</span>
            <span style={styles.allowedBadge}>Letters A-Z</span>
            <span style={styles.allowedBadge}>Numbers 0-9</span>
            <span style={styles.allowedBadge}>No spaces</span>
            <span style={styles.allowedBadge}>No special characters</span>
          </div>
          
          {/* Search validation message */}
          {!searchValidation.isValid && searchTerm && (
            <div className="shake-animation" style={styles.validationError}>
              ⚠️ {searchValidation.message}
            </div>
          )}
          
          {/* Search hint for better results */}
          {searchValidation.isValid && searchTerm.length === 1 && (
            <div style={styles.validationHint}>
              💡 Type at least 2 characters for better search results
            </div>
          )}
          
          {/* No results message */}
          {searchValidation.isValid && searchTerm.length > 0 && filteredEmployees.length === 0 && (
            <div style={styles.validationHint}>
              💡 No results found for "{searchTerm}". Try a different search term.
            </div>
          )}

          <div style={styles.tableWrapper}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>ID Code</th>
                  {!isMobile && <th style={styles.th}>Full Name</th>}
                  {isMobile && <th style={styles.th}>Name</th>}
                  <th style={styles.th}>Role</th>
                  {!isMobile && <th style={styles.th}>Sector</th>}
                  <th style={styles.th}>Contact</th>
                </tr>
              </thead>
              <tbody>
                {filteredEmployees.length > 0 ? (
                  filteredEmployees.map((emp, index) => (
                    <tr 
                      key={emp._id} 
                      className="table-row"
                      style={{
                        ...(hoveredRow === emp._id ? { background: "#fff7ed" } : {}),
                        animation: `fadeInUp ${0.3 + index * 0.05}s ease-out forwards`,
                        opacity: 0,
                      }}
                      onMouseEnter={() => setHoveredRow(emp._id)}
                      onMouseLeave={() => setHoveredRow(null)}
                    >
                      <td style={{...styles.td, color: "#ea580c", fontWeight: "600"}}>{emp.employeeNumber}</td>
                      <td style={{...styles.td, fontWeight: "bold", color: "#1e3a8a"}}>
                        {emp.firstName} {isMobile && emp.lastName?.charAt(0)}.{!isMobile && emp.lastName}
                      </td>
                      <td style={styles.td}>
                        <span style={styles.badge}>{emp.position}</span>
                      </td>
                      {!isMobile && (
                        <td style={{...styles.td, color: "#f97316", fontWeight: "500"}}>
                          {emp.department?.departmentCode} - {emp.department?.departmentName?.length > 15 ? emp.department.departmentName.substring(0, 12) + "..." : emp.department?.departmentName || "Unassigned"}
                        </td>
                      )}
                      <td style={styles.td}>{emp.telephone}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" style={styles.emptyState}>
                      {searchTerm ? `No employees found matching "${searchTerm}".` : "No employees found. Click 'Add New Employee' to get started."}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Employee;