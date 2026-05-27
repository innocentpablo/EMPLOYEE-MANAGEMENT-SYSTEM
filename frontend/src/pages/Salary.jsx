import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { getSalariesAPI, createSalaryAPI, updateSalaryAPI, deleteSalaryAPI } from "../api/salary";
import { getEmployeesAPI } from "../api/employee";
import LoadingOverlay from "../components/LoadingOverlay";

const Salary = () => {
  const [salaries, setSalaries] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [hoveredRow, setHoveredRow] = useState(null);
  const [formData, setFormData] = useState({ employeeId: "", month: "" });
  const [editingId, setEditingId] = useState(null);
  const [editMonth, setEditMonth] = useState("");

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

  const loadData = async () => {
    try {
      setLoading(true);
      const sRes = await getSalariesAPI();
      const eRes = await getEmployeesAPI();
      setSalaries(sRes.data);
      setEmployees(eRes.data);
    } catch (err) {
      console.error(err);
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
      await createSalaryAPI(formData);
      setFormData({ employeeId: "", month: "" });
      setSuccess("Salary record created successfully!");
      setShowForm(false);
      loadData();
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err.response?.data?.message || "Calculation routine rejected.");
      setTimeout(() => setError(""), 3000);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (id) => {
    setLoading(true);
    try {
      await updateSalaryAPI(id, { month: editMonth });
      setEditingId(null);
      setSuccess("Salary record updated successfully!");
      loadData();
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError("Failed to modify execution period");
      setTimeout(() => setError(""), 3000);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Confirm permanent removal of salary record?")) {
      setLoading(true);
      try {
        await deleteSalaryAPI(id);
        setSuccess("Salary record deleted successfully!");
        loadData();
        setTimeout(() => setSuccess(""), 3000);
      } catch (err) {
        setError("Removal execution blocked");
        setTimeout(() => setError(""), 3000);
      } finally {
        setLoading(false);
      }
    }
  };

  // Filter salaries based on search
  const filteredSalaries = salaries.filter(sal => {
    const matchesSearch = searchTerm === "" || 
      (sal.employee?.firstName && sal.employee.firstName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (sal.employee?.lastName && sal.employee.lastName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (sal.employee?.employeeNumber && sal.employee.employeeNumber.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesSearch;
  });

  // Calculate totals
  const totalGrossSalary = filteredSalaries.reduce((sum, sal) => sum + (sal.grossSalary || 0), 0);
  const totalDeductions = filteredSalaries.reduce((sum, sal) => sum + (sal.totalDeduction || 0), 0);
  const totalNetSalary = filteredSalaries.reduce((sum, sal) => sum + (sal.netSalary || 0), 0);

  // Add animation keyframes
  useEffect(() => {
    const styleSheet = document.createElement("style");
    styleSheet.textContent = `
      @keyframes fadeInUp {
        from { opacity: 0; transform: translateY(30px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      @keyframes slideInLeft {
        from { opacity: 0; transform: translateX(-30px); }
        to { opacity: 1; transform: translateX(0); }
      }
      @keyframes slideInRight {
        from { opacity: 0; transform: translateX(30px); }
        to { opacity: 1; transform: translateX(0); }
      }
      @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
      }
      @keyframes shimmer {
        0% { background-position: -1000px 0; }
        100% { background-position: 1000px 0; }
      }
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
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
      .table-row {
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      }
      .table-row:hover {
        background: rgba(249, 115, 22, 0.08);
        transform: translateX(5px);
      }
      .stat-card {
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        cursor: pointer;
      }
      .stat-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 8px 25px rgba(0,0,0,0.1);
      }
      .modal-enter {
        animation: fadeIn 0.3s ease-out;
      }
      .btn-hover {
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      }
      .btn-hover:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(249, 115, 22, 0.3);
      }
      
      @media (max-width: 768px) {
        .table-row:active {
          transform: scale(0.99);
        }
        .stat-card:active {
          transform: scale(0.98);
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
      transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
      width: isMobile ? "100%" : "auto",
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
      animation: "fadeIn 0.3s ease-out",
    },
    formContainer: {
      background: "#ffffff",
      borderRadius: "20px",
      padding: isMobile ? "1.5rem" : "2rem",
      width: "100%",
      maxWidth: isMobile ? "95%" : isTablet ? "90%" : "500px",
      maxHeight: "90vh",
      overflowY: "auto",
      border: "1px solid #fed7aa",
      boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
      animation: "slideInRight 0.4s ease-out",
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
    select: {
      width: "100%",
      padding: "0.75rem",
      background: "#fef3c7",
      border: "1px solid #fed7aa",
      borderRadius: "10px",
      color: "#1e3a8a",
      fontSize: isMobile ? "0.85rem" : "0.9rem",
      transition: "all 0.3s ease",
      boxSizing: "border-box",
      cursor: "pointer",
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
    },
    searchInput: {
      width: "100%",
      padding: "0.6rem 1rem",
      background: "#fef3c7",
      border: "1px solid #fed7aa",
      borderRadius: "10px",
      color: "#1e3a8a",
      fontSize: isMobile ? "0.8rem" : "0.85rem",
      transition: "all 0.3s ease",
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
      minWidth: isMobile ? "600px" : "auto",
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
    actionButtons: {
      display: "flex",
      gap: "0.5rem",
      flexWrap: "wrap",
    },
    editBtn: {
      background: "rgba(245, 158, 11, 0.1)",
      border: "1px solid #f59e0b",
      color: "#f59e0b",
      padding: "0.25rem 0.75rem",
      borderRadius: "6px",
      cursor: "pointer",
      fontSize: "0.7rem",
      fontWeight: "600",
      transition: "all 0.3s ease",
    },
    deleteBtn: {
      background: "rgba(239, 68, 68, 0.1)",
      border: "1px solid #ef4444",
      color: "#ef4444",
      padding: "0.25rem 0.75rem",
      borderRadius: "6px",
      cursor: "pointer",
      fontSize: "0.7rem",
      fontWeight: "600",
      transition: "all 0.3s ease",
    },
    commitBtn: {
      background: "rgba(16, 185, 129, 0.1)",
      border: "1px solid #10b981",
      color: "#10b981",
      padding: "0.25rem 0.75rem",
      borderRadius: "6px",
      cursor: "pointer",
      fontSize: "0.7rem",
      fontWeight: "600",
      transition: "all 0.3s ease",
    },
    cancelBtn: {
      background: "rgba(107, 114, 128, 0.1)",
      border: "1px solid #6b7280",
      color: "#6b7280",
      padding: "0.25rem 0.75rem",
      borderRadius: "6px",
      cursor: "pointer",
      fontSize: "0.7rem",
      fontWeight: "600",
      transition: "all 0.3s ease",
    },
    editInput: {
      padding: "0.25rem 0.5rem",
      background: "#fef3c7",
      border: "1px solid #fed7aa",
      borderRadius: "6px",
      color: "#1e3a8a",
      fontSize: "0.8rem",
      width: "120px",
      transition: "all 0.3s ease",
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
    badge: {
      display: "inline-block",
      padding: "0.25rem 0.75rem",
      borderRadius: "20px",
      fontSize: "0.7rem",
      fontWeight: "600",
      background: "rgba(249, 115, 22, 0.15)",
      color: "#ea580c",
    },
    loadingState: {
      textAlign: "center",
      padding: "3rem",
      color: "#c2410c",
    },
  };

  if (loading && salaries.length === 0) {
    return <LoadingOverlay message="Loading salary records..." />;
  }

  return (
    <div style={styles.appContainer}>
      <Navbar />
      <main style={styles.mainContent}>
        {/* Header with animation */}
        <div className="fade-in-up" style={styles.header}>
          <div style={styles.title}>Salary Management</div>
          <div style={styles.subtitle}>Manage employee salary records and calculations</div>
        </div>

        {/* Statistics Cards with animations */}
        <div className="fade-in-up" style={styles.statsCards}>
          <div className="stat-card" style={styles.statCard}>
            <div style={styles.statLabel}>Total Records</div>
            <div style={styles.statValue}>{filteredSalaries.length}</div>
            <div style={styles.statSub}>Salary Entries</div>
          </div>
          <div className="stat-card" style={styles.statCard}>
            <div style={styles.statLabel}>Total Gross Salary</div>
            <div style={styles.statValue}>{totalGrossSalary.toLocaleString()} RWF</div>
            <div style={styles.statSub}>Before Deductions</div>
          </div>
          <div className="stat-card" style={styles.statCard}>
            <div style={styles.statLabel}>Total Net Salary</div>
            <div style={styles.statValue}>{totalNetSalary.toLocaleString()} RWF</div>
            <div style={styles.statSub}>After Deductions</div>
          </div>
        </div>

        {/* Add Button with pulse effect */}
        <button 
          className="pulse-hover btn-hover"
          style={styles.addButton}
          onClick={() => setShowForm(true)}
          disabled={loading}
        >
          <span>➕</span> Add Salary Record
        </button>

        {/* Form Modal with animations */}
        {showForm && (
          <div className="modal-enter" style={styles.modalOverlay} onClick={() => !loading && setShowForm(false)}>
            <div className="slide-in-right" style={styles.formContainer} onClick={(e) => e.stopPropagation()}>
              <div style={styles.formTitle}>
                <span>Add Salary Record</span>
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
                  <label style={styles.label}>Select Employee</label>
                  <select 
                    style={styles.select}
                    value={formData.employeeId} 
                    onChange={(e) => setFormData({...formData, employeeId: e.target.value})} 
                    required
                    disabled={loading}
                  >
                    <option value="">Choose Employee</option>
                    {employees.map((emp) => (
                      <option key={emp._id} value={emp._id}>
                        {emp.firstName} {emp.lastName} ({emp.employeeNumber})
                      </option>
                    ))}
                  </select>
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Month & Year</label>
                  <input 
                    type="month" 
                    style={styles.input}
                    value={formData.month} 
                    onChange={(e) => setFormData({...formData, month: e.target.value})} 
                    required 
                    disabled={loading}
                  />
                </div>
                <button 
                  type="submit" 
                  className="pulse-hover btn-hover"
                  style={styles.submitBtn}
                  disabled={loading}
                >
                  {loading ? "Processing..." : "Run Calculations"}
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Salary Table */}
        <div className="fade-in-up" style={styles.tablePanel}>
          <div style={styles.tableHeader}>
            <div style={styles.searchBox}>
              <input
                type="text"
                placeholder="🔍 Search by employee name..."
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
              📊 {filteredSalaries.length} / {salaries.length} records
            </div>
          </div>

          <div style={styles.tableWrapper}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Employee</th>
                  <th style={styles.th}>Period</th>
                  <th style={styles.th}>Gross Salary</th>
                  {!isMobile && <th style={styles.th}>Deduction</th>}
                  <th style={styles.th}>Net Salary</th>
                  <th style={styles.th}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredSalaries.length > 0 ? (
                  filteredSalaries.map((sal, index) => (
                    <tr 
                      key={sal._id}
                      className="table-row"
                      style={{
                        ...(hoveredRow === sal._id ? { background: "#fff7ed" } : {}),
                        animation: `fadeInUp ${0.3 + index * 0.05}s ease-out forwards`,
                        opacity: 0,
                      }}
                      onMouseEnter={() => setHoveredRow(sal._id)}
                      onMouseLeave={() => setHoveredRow(null)}
                    >
                      <td style={{...styles.td, fontWeight: "bold", color: "#1e3a8a"}}>
                        {sal.employee?.firstName} {sal.employee?.lastName}
                        <div style={{ fontSize: "0.7rem", color: "#ea580c" }}>{sal.employee?.employeeNumber}</div>
                       </td>
                      <td style={styles.td}>
                        {editingId === sal._id ? (
                          <input 
                            type="month" 
                            value={editMonth} 
                            onChange={(e) => setEditMonth(e.target.value)} 
                            style={styles.editInput}
                            className="fade-in"
                          />
                        ) : (
                          <span style={styles.badge}>{sal.month}</span>
                        )}
                      </td>
                      <td style={{...styles.td, color: "#059669", fontWeight: "600"}}>
                        {sal.grossSalary?.toLocaleString()} RWF
                      </td>
                      {!isMobile && (
                        <td style={{...styles.td, color: "#dc2626", fontWeight: "600"}}>
                          -{sal.totalDeduction?.toLocaleString()} RWF
                        </td>
                      )}
                      <td style={{...styles.td, color: "#f97316", fontWeight: "700", fontSize: isMobile ? "0.85rem" : "1rem"}}>
                        {sal.netSalary?.toLocaleString()} RWF
                      </td>
                      <td style={styles.td}>
                        {editingId === sal._id ? (
                          <div style={styles.actionButtons}>
                            <button 
                              onClick={() => handleUpdate(sal._id)} 
                              style={styles.commitBtn}
                              className="pulse-hover"
                            >
                              ✓ Save
                            </button>
                            <button 
                              onClick={() => setEditingId(null)} 
                              style={styles.cancelBtn}
                              className="pulse-hover"
                            >
                              ✗ Cancel
                            </button>
                          </div>
                        ) : (
                          <div style={styles.actionButtons}>
                            <button 
                              onClick={() => { setEditingId(sal._id); setEditMonth(sal.month); }} 
                              style={styles.editBtn}
                              className="pulse-hover"
                            >
                              ✎ Edit
                            </button>
                            <button 
                              onClick={() => handleDelete(sal._id)} 
                              style={styles.deleteBtn}
                              className="pulse-hover"
                            >
                              🗑 Delete
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" style={styles.emptyState}>
                      {searchTerm ? "No matching salary records found." : "No salary records found. Click 'Add Salary Record' to get started."}
                    </td>
                  </tr>
                )}
              </tbody>
              {filteredSalaries.length > 0 && (
                <tfoot>
                  <tr style={{ borderTop: "2px solid #fed7aa", background: "#fff7ed" }}>
                    <td style={{...styles.td, fontWeight: "bold", color: "#c2410c"}} colSpan={isMobile ? 2 : 3}>
                      TOTAL
                    </td>
                    <td style={{...styles.td, fontWeight: "bold", color: "#059669"}}>
                      {totalGrossSalary.toLocaleString()} RWF
                    </td>
                    {!isMobile && (
                      <td style={{...styles.td, fontWeight: "bold", color: "#dc2626"}}>
                        {totalDeductions.toLocaleString()} RWF
                      </td>
                    )}
                    <td style={{...styles.td, fontWeight: "bold", color: "#f97316", fontSize: "1rem"}}>
                      {totalNetSalary.toLocaleString()} RWF
                    </td>
                    <td style={styles.td}></td>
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

export default Salary;