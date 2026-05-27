import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { getDepartmentsAPI, createDepartmentAPI } from "../api/department";

const Department = () => {
  const [departments, setDepartments] = useState([]);
  const [formData, setFormData] = useState({ 
    departmentCode: "", 
    departmentName: "", 
    grossSalary: "", 
    totalDeduction: "" 
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 768);
  const [hoveredRow, setHoveredRow] = useState(null);
  const [loading, setLoading] = useState(false);
  const [validationErrors, setValidationErrors] = useState({});

  // Handle window resize
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth <= 480;
  const isTablet = windowWidth > 480 && windowWidth <= 768;

  // Validation functions
  const validateDepartmentCode = (code) => {
    const regex = /^[A-Za-z0-9]+$/;
    if (!code) return "Department code is required";
    if (!regex.test(code)) return "Only letters and numbers allowed (no spaces or special characters)";
    if (code.length < 2) return "Minimum 2 characters";
    if (code.length > 10) return "Maximum 10 characters";
    return "";
  };

  const validateDepartmentName = (name) => {
    const regex = /^[A-Za-z0-9\s\-&]+$/;
    if (!name) return "Department name is required";
    if (!regex.test(name)) return "Only letters, numbers, spaces, hyphens, and & allowed";
    if (name.length < 3) return "Minimum 3 characters";
    if (name.length > 50) return "Maximum 50 characters";
    return "";
  };

  const validateSalary = (salary) => {
    if (!salary) return "Gross salary is required";
    const num = Number(salary);
    if (isNaN(num)) return "Must be a valid number";
    if (num < 0) return "Must be greater than 0";
    if (num > 1000000000) return "Maximum 1,000,000,000 RWF";
    return "";
  };

  const validateDeduction = (deduction, grossSalary) => {
    if (!deduction) return "Total deduction is required";
    const num = Number(deduction);
    const gross = Number(grossSalary);
    if (isNaN(num)) return "Must be a valid number";
    if (num < 0) return "Must be greater than or equal to 0";
    if (num > gross) return `Cannot exceed gross salary (${gross.toLocaleString()} RWF)`;
    return "";
  };

  const validateForm = () => {
    const errors = {};
    
    errors.departmentCode = validateDepartmentCode(formData.departmentCode);
    errors.departmentName = validateDepartmentName(formData.departmentName);
    errors.grossSalary = validateSalary(formData.grossSalary);
    errors.totalDeduction = validateDeduction(formData.totalDeduction, formData.grossSalary);
    
    setValidationErrors(errors);
    
    return !Object.values(errors).some(error => error !== "");
  };

  const fetchDepts = async () => {
    try {
      setLoading(true);
      const res = await getDepartmentsAPI();
      if (res && res.data) {
        setDepartments(res.data);
      } else {
        setDepartments([]);
      }
    } catch (err) {
      console.error("Error fetching departments:", err);
      setError("Failed to load departments");
      setDepartments([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { 
    fetchDepts(); 
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setError("");
    setSuccess("");
    setLoading(true);
    
    try {
      await createDepartmentAPI(formData);
      setFormData({ 
        departmentCode: "", 
        departmentName: "", 
        grossSalary: "", 
        totalDeduction: "" 
      });
      setSuccess("Department added successfully!");
      setShowForm(false);
      setValidationErrors({});
      await fetchDepts();
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      const errorMessage = err.response?.data?.message || "Structural modification rejected.";
      setError(errorMessage);
      setTimeout(() => setError(""), 3000);
    } finally {
      setLoading(false);
    }
  };

  // Handle input change with validation
  const handleInputChange = (field, value) => {
    setFormData({...formData, [field]: value});
    
    // Real-time validation
    let error = "";
    if (field === "departmentCode") error = validateDepartmentCode(value);
    if (field === "departmentName") error = validateDepartmentName(value);
    if (field === "grossSalary") error = validateSalary(value);
    if (field === "totalDeduction") error = validateDeduction(value, formData.grossSalary);
    
    setValidationErrors({...validationErrors, [field]: error});
  };

  // Format input for department code (uppercase, no spaces)
  const handleCodeChange = (e) => {
    let value = e.target.value.toUpperCase();
    value = value.replace(/[^A-Z0-9]/g, '');
    handleInputChange("departmentCode", value);
  };

  // Filter departments based on search
  const filteredDepartments = Array.isArray(departments) ? departments.filter(dept => {
    const matchesSearch = searchTerm === "" || 
      (dept.departmentCode && dept.departmentCode.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (dept.departmentName && dept.departmentName.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesSearch;
  }) : [];

  // Calculate totals with null checks
  const totalGrossSalary = Array.isArray(departments) ? departments.reduce((sum, dept) => sum + (dept.grossSalary || 0), 0) : 0;
  const totalDeductions = Array.isArray(departments) ? departments.reduce((sum, dept) => sum + (dept.totalDeduction || 0), 0) : 0;
  const totalNetSalary = totalGrossSalary - totalDeductions;

  // Add animation keyframes to document
  useEffect(() => {
    const styleSheet = document.createElement("style");
    styleSheet.textContent = `
      @keyframes fadeInUp {
        from {
          opacity: 0;
          transform: translateY(30px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      
      @keyframes fadeIn {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }
      
      @keyframes slideInLeft {
        from {
          opacity: 0;
          transform: translateX(-30px);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }
      
      @keyframes slideInRight {
        from {
          opacity: 0;
          transform: translateX(30px);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }
      
      @keyframes pulse {
        0%, 100% {
          transform: scale(1);
        }
        50% {
          transform: scale(1.05);
        }
      }
      
      @keyframes shake {
        0%, 100% {
          transform: translateX(0);
        }
        25% {
          transform: translateX(-5px);
        }
        75% {
          transform: translateX(5px);
        }
      }
      
      .fade-in-up {
        animation: fadeInUp 0.5s ease-out forwards;
      }
      
      .fade-in {
        animation: fadeIn 0.4s ease-out forwards;
      }
      
      .slide-in-left {
        animation: slideInLeft 0.3s ease-out forwards;
      }
      
      .slide-in-right {
        animation: slideInRight 0.4s ease-out forwards;
      }
      
      .pulse-hover:hover {
        animation: pulse 0.3s ease-in-out;
      }
      
      .shake-animation {
        animation: shake 0.3s ease-in-out;
      }
      
      .table-row {
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      }
      
      .table-row:hover {
        background: rgba(249, 115, 22, 0.08);
        transform: translateX(5px);
      }
      
      .modal-enter {
        animation: fadeIn 0.3s ease-out;
      }
      
      .stat-card {
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        cursor: pointer;
      }
      
      .stat-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 8px 25px rgba(0,0,0,0.1);
      }
      
      .input-error {
        border-color: #dc2626 !important;
        background: rgba(220, 38, 38, 0.05) !important;
      }
      
      .error-message {
        color: #dc2626;
        font-size: 0.7rem;
        margin-top: 0.25rem;
        display: block;
      }
      
      @media (max-width: 768px) {
        .table-row:active {
          transform: scale(0.99);
        }
      }
    `;
    document.head.appendChild(styleSheet);
    
    return () => {
      document.head.removeChild(styleSheet);
    };
  }, []);

  const styles = {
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
    },
    subtitle: {
      color: "#64748b",
      fontSize: isMobile ? "0.8rem" : "0.9rem",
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
      gap: "0.5rem",
      transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
      boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
    },
    statsCards: {
      display: "grid",
      gridTemplateColumns: isMobile ? "1fr" : isTablet ? "repeat(2, 1fr)" : "repeat(3, 1fr)",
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
      transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
      cursor: "pointer",
    },
    statLabel: {
      color: "#c2410c",
      fontSize: "0.7rem",
      textTransform: "uppercase",
      letterSpacing: "1px",
      marginBottom: "0.5rem",
      fontWeight: "600",
    },
    statValue: {
      color: "#9a3412",
      fontSize: isMobile ? "1.2rem" : "1.5rem",
      fontWeight: "700",
    },
    statSub: {
      color: "#ea580c",
      fontSize: "0.7rem",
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
      animation: "fadeIn 0.3s ease-out",
    },
    formContainer: {
      background: "#ffffff",
      borderRadius: "20px",
      padding: isMobile ? "1.5rem" : "2rem",
      width: "100%",
      maxWidth: "500px",
      maxHeight: "90vh",
      overflowY: "auto",
      border: "1px solid #fed7aa",
      boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
      animation: "slideInRight 0.4s ease-out",
    },
    formTitle: {
      fontSize: "1.5rem",
      fontWeight: "700",
      color: "#1e3a8a",
      marginBottom: "1.5rem",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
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
      fontSize: "0.9rem",
      transition: "all 0.3s ease",
      boxSizing: "border-box",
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
    },
    searchBox: {
      flex: 1,
      minWidth: "200px",
    },
    searchInput: {
      width: "100%",
      padding: "0.6rem 1rem",
      background: "#fef3c7",
      border: "1px solid #fed7aa",
      borderRadius: "10px",
      color: "#1e3a8a",
      fontSize: "0.85rem",
      transition: "all 0.3s ease",
    },
    stats: {
      color: "#c2410c",
      fontSize: "0.8rem",
    },
    tableWrapper: {
      overflowX: "auto",
      marginTop: "1rem",
    },
    table: {
      width: "100%",
      borderCollapse: "collapse",
    },
    th: {
      padding: "1rem",
      textAlign: "left",
      color: "#c2410c",
      fontSize: "0.75rem",
      textTransform: "uppercase",
      letterSpacing: "1px",
      borderBottom: "1px solid #fed7aa",
      background: "#fff7ed",
    },
    td: {
      padding: "1rem",
      color: "#334155",
      fontSize: "0.85rem",
      borderBottom: "1px solid #f1f5f9",
    },
    emptyState: {
      textAlign: "center",
      padding: "3rem",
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
      animation: "slideInLeft 0.3s ease-out",
    },
    errorMsg: {
      background: "rgba(239, 68, 68, 0.1)",
      border: "1px solid rgba(239, 68, 68, 0.3)",
      color: "#dc2626",
      padding: "0.75rem",
      borderRadius: "10px",
      marginBottom: "1rem",
      fontSize: "0.85rem",
      animation: "slideInLeft 0.3s ease-out",
    },
    loadingState: {
      textAlign: "center",
      padding: "3rem",
      color: "#c2410c",
    },
    validationHint: {
      fontSize: "0.7rem",
      color: "#64748b",
      marginTop: "0.25rem",
    },
  };

  if (loading && departments.length === 0) {
    return (
      <div style={styles.appContainer}>
        <Navbar />
        <main style={styles.mainContent}>
          <div style={styles.loadingState}>
            <div>Loading departments...</div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div style={styles.appContainer}>
      <Navbar />
      <main style={styles.mainContent}>
        {/* Header with animation */}
        <div className="fade-in-up" style={styles.header}>
          <div style={styles.title}>Department Management</div>
          <div style={styles.subtitle}>Manage departments and payroll structure</div>
        </div>

        {/* Statistics Cards with animations */}
        <div className="fade-in-up" style={styles.statsCards}>
          <div className="stat-card" style={styles.statCard}>
            <div style={styles.statLabel}>Total Departments</div>
            <div style={styles.statValue}>{departments.length}</div>
            <div style={styles.statSub}>Active Units</div>
          </div>
          <div className="stat-card" style={styles.statCard}>
            <div style={styles.statLabel}>Total Gross Salary</div>
            <div style={styles.statValue}>{totalGrossSalary.toLocaleString()} RWF</div>
            <div style={styles.statSub}>Monthly Budget</div>
          </div>
          <div className="stat-card" style={styles.statCard}>
            <div style={styles.statLabel}>Total Net Salary</div>
            <div style={styles.statValue}>{totalNetSalary.toLocaleString()} RWF</div>
            <div style={styles.statSub}>After Deductions</div>
          </div>
        </div>

        {/* Add Button with pulse effect */}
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
          <span>➕</span> Add New Department
        </button>

        {/* Form Modal with animations and validation */}
        {showForm && (
          <div className="modal-enter" style={styles.modalOverlay} onClick={() => !loading && setShowForm(false)}>
            <div style={styles.formContainer} onClick={(e) => e.stopPropagation()}>
              <div style={styles.formTitle}>
                <span>Add New Department</span>
                <button 
                  className="pulse-hover"
                  style={styles.closeBtn} 
                  onClick={() => setShowForm(false)} 
                  disabled={loading}
                  onMouseEnter={(e) => e.target.style.background = "rgba(239, 68, 68, 0.2)"}
                  onMouseLeave={(e) => e.target.style.background = "rgba(239, 68, 68, 0.1)"}
                >
                  ✕
                </button>
              </div>
              {error && <div style={styles.errorMsg}>{error}</div>}
              {success && <div style={styles.successMsg}>{success}</div>}
              <form onSubmit={handleSubmit}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Sector Code *</label>
                  <input 
                    type="text" 
                    style={{
                      ...styles.input,
                      ...(validationErrors.departmentCode ? { borderColor: "#dc2626", background: "rgba(220, 38, 38, 0.05)" } : {})
                    }}
                    value={formData.departmentCode} 
                    onChange={handleCodeChange}
                    required 
                    placeholder="e.g., IT, HR, FIN"
                    onFocus={(e) => {
                      e.target.style.borderColor = "#f97316";
                      e.target.style.boxShadow = "0 0 0 2px rgba(249, 115, 22, 0.2)";
                    }}
                    onBlur={(e) => {
                      if (!validationErrors.departmentCode) {
                        e.target.style.borderColor = "#fed7aa";
                      }
                      e.target.style.boxShadow = "none";
                    }}
                    disabled={loading}
                    maxLength={10}
                  />
                  {validationErrors.departmentCode && (
                    <div className="error-message">{validationErrors.departmentCode}</div>
                  )}
                  <div style={styles.validationHint}>
                    💡 Only letters and numbers, 2-10 characters (e.g., IT, HR, FINANCE)
                  </div>
                </div>
                
                <div style={styles.formGroup}>
                  <label style={styles.label}>Division Designation *</label>
                  <input 
                    type="text" 
                    style={{
                      ...styles.input,
                      ...(validationErrors.departmentName ? { borderColor: "#dc2626", background: "rgba(220, 38, 38, 0.05)" } : {})
                    }}
                    value={formData.departmentName} 
                    onChange={(e) => handleInputChange("departmentName", e.target.value)} 
                    required 
                    placeholder="e.g., Information Technology"
                    disabled={loading}
                    maxLength={50}
                  />
                  {validationErrors.departmentName && (
                    <div className="error-message">{validationErrors.departmentName}</div>
                  )}
                  <div style={styles.validationHint}>
                    💡 Letters, numbers, spaces, hyphens, and & allowed (3-50 characters)
                  </div>
                </div>
                
                <div style={styles.formGroup}>
                  <label style={styles.label}>Gross Base (RWF) *</label>
                  <input 
                    type="number" 
                    style={{
                      ...styles.input,
                      ...(validationErrors.grossSalary ? { borderColor: "#dc2626", background: "rgba(220, 38, 38, 0.05)" } : {})
                    }}
                    value={formData.grossSalary} 
                    onChange={(e) => handleInputChange("grossSalary", e.target.value)} 
                    required 
                    placeholder="0"
                    disabled={loading}
                    min="0"
                    step="1000"
                  />
                  {validationErrors.grossSalary && (
                    <div className="error-message">{validationErrors.grossSalary}</div>
                  )}
                  <div style={styles.validationHint}>
                    💡 Must be a positive number, maximum 1,000,000,000 RWF
                  </div>
                </div>
                
                <div style={styles.formGroup}>
                  <label style={styles.label}>Static Deduction (RWF) *</label>
                  <input 
                    type="number" 
                    style={{
                      ...styles.input,
                      ...(validationErrors.totalDeduction ? { borderColor: "#dc2626", background: "rgba(220, 38, 38, 0.05)" } : {})
                    }}
                    value={formData.totalDeduction} 
                    onChange={(e) => handleInputChange("totalDeduction", e.target.value)} 
                    required 
                    placeholder="0"
                    disabled={loading}
                    min="0"
                    step="1000"
                  />
                  {validationErrors.totalDeduction && (
                    <div className="error-message">{validationErrors.totalDeduction}</div>
                  )}
                  <div style={styles.validationHint}>
                    💡 Cannot exceed Gross Salary, must be 0 or positive
                  </div>
                </div>
                
                <button 
                  type="submit" 
                  className="pulse-hover"
                  style={styles.submitBtn}
                  onMouseEnter={(e) => {
                    if (!loading) {
                      e.target.style.transform = "translateY(-2px)";
                      e.target.style.boxShadow = "0 4px 12px rgba(249, 115, 22, 0.3)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = "translateY(0)";
                    e.target.style.boxShadow = "none";
                  }}
                  disabled={loading}
                >
                  {loading ? "Processing..." : "ADD DEPARTMENT"}
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Departments Table */}
        <div className="fade-in-up" style={styles.tablePanel}>
          <div style={styles.tableHeader}>
            <div style={styles.searchBox}>
              <input
                type="text"
                placeholder="🔍 Search by code or name..."
                style={styles.searchInput}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onFocus={(e) => {
                  e.target.style.borderColor = "#f97316";
                  e.target.style.boxShadow = "0 0 0 2px rgba(249, 115, 22, 0.2)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "#fed7aa";
                  e.target.style.boxShadow = "none";
                }}
              />
            </div>
            <div style={styles.stats}>
              📊 {filteredDepartments.length} / {departments.length} departments
            </div>
          </div>

          <div style={styles.tableWrapper}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Code</th>
                  {!isMobile && <th style={styles.th}>Department Name</th>}
                  {isMobile && <th style={styles.th}>Name</th>}
                  <th style={styles.th}>Gross Salary</th>
                  {!isMobile && <th style={styles.th}>Deduction</th>}
                  <th style={styles.th}>Net Salary</th>
                </tr>
              </thead>
              <tbody>
                {filteredDepartments.length > 0 ? (
                  filteredDepartments.map((dept, index) => {
                    const grossSalary = dept.grossSalary || 0;
                    const totalDeduction = dept.totalDeduction || 0;
                    const netSalary = grossSalary - totalDeduction;
                    return (
                      <tr 
                        key={dept._id} 
                        className="table-row"
                        style={{
                          ...(hoveredRow === dept._id ? { background: "#fff7ed" } : {}),
                          animation: `fadeInUp ${0.3 + index * 0.05}s ease-out forwards`,
                          opacity: 0,
                        }}
                        onMouseEnter={() => setHoveredRow(dept._id)}
                        onMouseLeave={() => setHoveredRow(null)}
                      >
                        <td style={{...styles.td, color: "#ea580c", fontWeight: "600"}}>{dept.departmentCode || "N/A"}</td>
                        <td style={{...styles.td, fontWeight: "bold", color: "#1e3a8a"}}>{dept.departmentName || "N/A"}</td>
                        <td style={{...styles.td, color: "#059669", fontWeight: "600"}}>
                          {grossSalary.toLocaleString()} RWF
                        </td>
                        {!isMobile && (
                          <td style={{...styles.td, color: "#dc2626", fontWeight: "600"}}>
                            {totalDeduction.toLocaleString()} RWF
                          </td>
                        )}
                        <td style={{...styles.td, color: "#f97316", fontWeight: "700"}}>
                          {netSalary.toLocaleString()} RWF
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="5" style={styles.emptyState}>
                      {searchTerm ? "No matching departments found." : "No departments found. Click 'Add New Department' to get started."}
                    </td>
                  </tr>
                )}
              </tbody>
              {filteredDepartments.length > 0 && (
                <tfoot>
                  <tr style={{ borderTop: "2px solid #fed7aa", background: "#fff7ed" }}>
                    <td style={{...styles.td, fontWeight: "bold", color: "#c2410c"}} colSpan={isMobile ? 2 : 3}>
                      TOTAL
                    </td>
                    <td style={{...styles.td, fontWeight: "bold", color: "#059669"}}>
                      {filteredDepartments.reduce((sum, d) => sum + (d.grossSalary || 0), 0).toLocaleString()} RWF
                    </td>
                    {!isMobile && (
                      <td style={{...styles.td, fontWeight: "bold", color: "#dc2626"}}>
                        {filteredDepartments.reduce((sum, d) => sum + (d.totalDeduction || 0), 0).toLocaleString()} RWF
                      </td>
                    )}
                    <td style={{...styles.td, fontWeight: "bold", color: "#f97316"}}>
                      {filteredDepartments.reduce((sum, d) => sum + ((d.grossSalary || 0) - (d.totalDeduction || 0)), 0).toLocaleString()} RWF
                    </td>
                  </tr>
                </tfoot>
              )}
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Department;