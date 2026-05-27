import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { getMonthlyReportAPI } from "../api/report";
import LoadingOverlay from "../components/LoadingOverlay";

const Reports = () => {
  const [month, setMonth] = useState("");
  const [reportData, setReportData] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [hoveredRow, setHoveredRow] = useState(null);
  const [animateReport, setAnimateReport] = useState(false);

  // Handle window resize
  React.useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth <= 480;
  const isTablet = windowWidth > 480 && windowWidth <= 768;

  const handleFetchReport = async (e) => {
    e.preventDefault();
    if (!month) {
      setError("Please select a month");
      setTimeout(() => setError(""), 3000);
      return;
    }
    
    setLoading(true);
    setError("");
    setAnimateReport(false);
    try {
      const res = await getMonthlyReportAPI(month);
      setReportData(res.data);
      setHasSearched(true);
      setTimeout(() => setAnimateReport(true), 100);
    } catch (err) {
      setError("Error generating statement data arrays.");
      setTimeout(() => setError(""), 3000);
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  // Calculate totals
  const totalNetSalary = reportData.reduce((sum, row) => sum + (row.netSalary || 0), 0);

  // Add animation keyframes
  React.useEffect(() => {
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
      
      @keyframes shimmer {
        0% {
          background-position: -1000px 0;
        }
        100% {
          background-position: 1000px 0;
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
      
      .report-enter {
        animation: fadeInUp 0.6s ease-out forwards;
      }
      
      .table-row {
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      }
      
      .table-row:hover {
        background: rgba(249, 115, 22, 0.08);
        transform: translateX(5px);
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
      }
    `;
    document.head.appendChild(styleSheet);
    return () => document.head.removeChild(styleSheet);
  }, []);

  const styles = {
    appContainer: {
      minHeight: "100vh",
      background: "#f5f5f5",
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
    formPanel: {
      background: "#ffffff",
      borderRadius: "20px",
      padding: isMobile ? "1.5rem" : "2rem",
      border: "1px solid #fed7aa",
      marginBottom: "2rem",
      boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
      transition: "all 0.3s ease",
    },
    formTitle: {
      fontSize: "1.2rem",
      fontWeight: "700",
      color: "#1e3a8a",
      marginBottom: "1rem",
    },
    formRow: {
      display: "flex",
      alignItems: "flex-end",
      gap: "1rem",
      flexWrap: "wrap",
    },
    formGroup: {
      flex: 1,
      minWidth: "200px",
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
      background: "linear-gradient(135deg, #f97316, #ea580c)",
      border: "none",
      padding: "0.75rem 2rem",
      borderRadius: "10px",
      color: "#ffffff",
      fontWeight: "600",
      cursor: "pointer",
      fontSize: "0.9rem",
      transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
      minWidth: "150px",
      boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
    },
    reportContainer: {
      background: "#ffffff",
      borderRadius: "20px",
      border: "1px solid #fed7aa",
      overflow: "hidden",
      boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
      opacity: animateReport ? 1 : 0,
      transform: animateReport ? "translateY(0)" : "translateY(20px)",
      transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
    },
    reportHeader: {
      background: "linear-gradient(135deg, #fff7ed, #ffedd5)",
      padding: isMobile ? "1rem" : "1.5rem",
      borderBottom: "1px solid #fed7aa",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: "1rem",
    },
    companyInfo: {
      textAlign: "center",
      flex: 1,
    },
    companyName: {
      fontSize: isMobile ? "1.2rem" : "1.5rem",
      fontWeight: "800",
      color: "#1e3a8a",
      marginBottom: "0.25rem",
    },
    reportTitle: {
      color: "#c2410c",
      fontSize: "0.85rem",
      fontWeight: "600",
    },
    printBtn: {
      background: "rgba(249, 115, 22, 0.1)",
      border: "1px solid #f97316",
      padding: "0.5rem 1rem",
      borderRadius: "8px",
      color: "#f97316",
      fontWeight: "600",
      cursor: "pointer",
      fontSize: "0.8rem",
      transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    },
    tableWrapper: {
      overflowX: "auto",
      padding: isMobile ? "0.5rem" : "1rem",
    },
    table: {
      width: "100%",
      borderCollapse: "collapse",
      minWidth: isMobile ? "500px" : "auto",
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
    badge: {
      display: "inline-block",
      padding: "0.25rem 0.75rem",
      borderRadius: "20px",
      fontSize: "0.7rem",
      fontWeight: "600",
      background: "rgba(249, 115, 22, 0.2)",
      color: "#ea580c",
    },
    emptyState: {
      textAlign: "center",
      padding: "3rem",
      color: "#94a3b8",
    },
    footer: {
      background: "#fff7ed",
      padding: "1rem",
      borderTop: "1px solid #fed7aa",
      display: "flex",
      justifyContent: "flex-end",
      fontWeight: "bold",
    },
    footerText: {
      color: "#c2410c",
    },
    footerAmount: {
      color: "#f97316",
      fontSize: "1.1rem",
      fontWeight: "700",
      marginLeft: "1rem",
    },
    errorMsg: {
      background: "rgba(239, 68, 68, 0.1)",
      border: "1px solid rgba(239, 68, 68, 0.3)",
      color: "#dc2626",
      padding: "0.75rem",
      borderRadius: "10px",
      marginTop: "1rem",
      fontSize: "0.85rem",
      animation: "slideInLeft 0.3s ease-out",
    },
  };

  // Print styles
  React.useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @media print {
        body * {
          visibility: hidden;
        }
        .printable-area, .printable-area * {
          visibility: visible;
        }
        .printable-area {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
        }
        .no-print {
          display: none !important;
        }
        @page {
          size: A4;
          margin: 2cm;
        }
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  if (loading) {
    return <LoadingOverlay message="Generating report..." />;
  }

  return (
    <div style={styles.appContainer}>
      <Navbar />
      <main style={styles.mainContent}>
        {/* Header with animation */}
        <div className="fade-in-up" style={styles.header}>
          <div style={styles.title}>Payroll Reports</div>
          <div style={styles.subtitle}>Generate and export monthly payroll statements</div>
        </div>

        {/* Form Panel with animation */}
        <div className="fade-in-up" style={styles.formPanel}>
          <div style={styles.formTitle}>Generate Monthly Payroll Report</div>
          <form onSubmit={handleFetchReport}>
            <div style={styles.formRow}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Target Execution Cycle</label>
                <input 
                  type="month" 
                  style={styles.input}
                  value={month} 
                  onChange={(e) => setMonth(e.target.value)} 
                  required 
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
              <button 
                type="submit" 
                className="pulse-hover btn-hover"
                style={styles.submitBtn}
                onMouseEnter={(e) => {
                  e.target.style.transform = "translateY(-2px)";
                  e.target.style.boxShadow = "0 4px 12px rgba(249, 115, 22, 0.3)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = "translateY(0)";
                  e.target.style.boxShadow = "0 2px 4px rgba(0,0,0,0.1)";
                }}
              >
                📊 Compile Report
              </button>
            </div>
          </form>
          {error && <div className="slide-in-left" style={styles.errorMsg}>{error}</div>}
        </div>

        {/* Report Results with animation */}
        {hasSearched && (
          <div className="printable-area report-enter" style={styles.reportContainer}>
            <div style={styles.reportHeader}>
              <div style={styles.companyInfo}>
                <div style={styles.companyName}>SmartPark Company Ltd</div>
                <div style={styles.reportTitle}>
                  Payroll Statement Register Sheet — {month}
                </div>
              </div>
              <button 
                onClick={handlePrint} 
                className="no-print pulse-hover"
                style={styles.printBtn}
                onMouseEnter={(e) => {
                  e.target.style.background = "rgba(249, 115, 22, 0.2)";
                  e.target.style.transform = "scale(1.05)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = "rgba(249, 115, 22, 0.1)";
                  e.target.style.transform = "scale(1)";
                }}
              >
                🖨️ Print / Export PDF
              </button>
            </div>

            <div style={styles.tableWrapper}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>First Name</th>
                    {!isMobile && <th style={styles.th}>Last Name</th>}
                    <th style={styles.th}>Position</th>
                    {!isMobile && <th style={styles.th}>Department</th>}
                    <th style={styles.th}>Net Salary</th>
                  </tr>
                </thead>
                <tbody>
                  {reportData.length === 0 ? (
                    <tr>
                      <td colSpan="5" style={styles.emptyState}>
                        No payroll records available for this period.
                      </td>
                    </tr>
                  ) : (
                    reportData.map((row, idx) => (
                      <tr 
                        key={row._id || idx}
                        className="table-row"
                        style={{
                          ...(hoveredRow === idx ? { background: "#fff7ed" } : {}),
                          animation: `fadeInUp ${0.3 + idx * 0.05}s ease-out forwards`,
                          opacity: 0,
                        }}
                        onMouseEnter={() => setHoveredRow(idx)}
                        onMouseLeave={() => setHoveredRow(null)}
                      >
                        <td style={{...styles.td, fontWeight: "bold", color: "#1e3a8a"}}>
                          {row.employee?.firstName}
                        </td>
                        {!isMobile && (
                          <td style={styles.td}>{row.employee?.lastName}</td>
                        )}
                        <td style={styles.td}>
                          <span style={styles.badge}>{row.employee?.position}</span>
                        </td>
                        {!isMobile && (
                          <td style={{...styles.td, color: "#ea580c", fontWeight: "500"}}>
                            {row.department?.departmentName?.length > 20 ? row.department.departmentName.substring(0, 18) + "..." : row.department?.departmentName}
                          </td>
                        )}
                        <td style={{...styles.td, color: "#f97316", fontWeight: "700", textAlign: "right"}}>
                          {row.netSalary?.toLocaleString()} RWF
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
                {reportData.length > 0 && (
                  <tfoot>
                    <tr style={{ background: "#fff7ed", borderTop: "2px solid #fed7aa" }}>
                      <td colSpan={isMobile ? 3 : 4} style={{...styles.td, fontWeight: "bold", color: "#c2410c", textAlign: "right"}}>
                        TOTAL NET PAYROLL
                      </td>
                      <td style={{...styles.td, color: "#f97316", fontWeight: "700", fontSize: "1rem", textAlign: "right"}}>
                        {totalNetSalary.toLocaleString()} RWF
                      </td>
                    </tr>
                  </tfoot>
                )}
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Reports;