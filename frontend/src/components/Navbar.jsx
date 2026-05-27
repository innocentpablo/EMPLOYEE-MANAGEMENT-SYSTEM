import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { logoutAPI } from "../api/auth";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [hoveredItem, setHoveredItem] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
      if (window.innerWidth > 768) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth <= 768;

  const handleLogout = async () => {
    try { 
      await logoutAPI(); 
      localStorage.removeItem("user"); 
      navigate("/login"); 
    } 
    catch (err) { 
      alert("Session shutdown failure"); 
    }
  };

  const handleMobileMenuClick = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleLinkClick = () => {
    if (isMobile) {
      setIsMobileMenuOpen(false);
    }
  };

  const menu = [
    { path: "/dashboard", label: "Dashboard", icon: "📊" },
    { path: "/employee", label: "Employees", icon: "👥" },
    { path: "/department", label: "Departments", icon: "🏢" },
    { path: "/salary", label: "Salary Ledger", icon: "💳" },
    { path: "/reports", label: "Reports Module", icon: "📋" },
  ];

  const styles = {
    sidebar: {
      width: isMobile && !isMobileMenuOpen ? "0" : isMobile ? "280px" : "280px",
      background: "linear-gradient(180deg, #0f172a 0%, #1e1b4b 100%)",
      color: "#ffffff",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      height: "100vh",
      position: "fixed",
      left: 0,
      top: 0,
      zIndex: 1000,
      boxShadow: "2px 0 10px rgba(0,0,0,0.1)",
      overflowY: "auto",
      overflowX: "hidden",
      transition: "width 0.3s ease",
    },
    mobileToggle: {
      position: "fixed",
      top: "15px",
      left: "15px",
      zIndex: 1001,
      background: "linear-gradient(135deg, #f97316, #ea580c)",
      border: "none",
      borderRadius: "10px",
      color: "#ffffff",
      fontSize: "1.2rem",
      cursor: "pointer",
      padding: "10px",
      display: isMobile ? "flex" : "none",
      alignItems: "center",
      justifyContent: "center",
      boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
    },
    overlay: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: "rgba(0,0,0,0.5)",
      zIndex: 999,
      display: isMobile && isMobileMenuOpen ? "block" : "none",
      transition: "all 0.3s ease",
    },
    sidebarHeader: {
      padding: "1.5rem",
      borderBottom: "1px solid rgba(255,255,255,0.1)",
      display: "flex",
      alignItems: "center",
      gap: "12px",
      marginBottom: "1rem",
    },
    brandIcon: {
      width: "45px",
      height: "45px",
      background: "linear-gradient(135deg, #8b5cf6, #3b82f6)",
      borderRadius: "12px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "1.3rem",
      fontWeight: "bold",
      color: "#ffffff",
    },
    brandText: {
      flex: 1,
    },
    brandH1: {
      fontSize: "1.2rem",
      fontWeight: "700",
      margin: 0,
      background: "linear-gradient(135deg, #fff 0%, #a78bfa 100%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    },
    brandSpan: {
      fontSize: "0.7rem",
      color: "#94a3b8",
    },
    sidebarMenu: {
      flex: 1,
      padding: "0 1rem",
    },
    menuLink: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      padding: "0.75rem 1rem",
      marginBottom: "0.5rem",
      borderRadius: "12px",
      color: "#cbd5e1",
      textDecoration: "none",
      transition: "all 0.3s ease",
      fontSize: "0.9rem",
      fontWeight: "500",
    },
    activeLink: {
      background: "linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(59, 130, 246, 0.2) 100%)",
      color: "#ffffff",
      borderLeft: "3px solid #8b5cf6",
    },
    sidebarFooter: {
      padding: "1.5rem",
      borderTop: "1px solid rgba(255,255,255,0.1)",
      marginTop: "auto",
    },
    logoutBtn: {
      width: "100%",
      padding: "0.75rem",
      background: "rgba(239, 68, 68, 0.2)",
      border: "1px solid rgba(239, 68, 68, 0.3)",
      borderRadius: "12px",
      color: "#ef4444",
      fontSize: "0.9rem",
      fontWeight: "600",
      cursor: "pointer",
      transition: "all 0.3s ease",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "8px",
    },
    closeIcon: {
      position: "absolute",
      top: "15px",
      right: "15px",
      background: "rgba(255,255,255,0.1)",
      border: "none",
      borderRadius: "8px",
      color: "#ffffff",
      fontSize: "1.2rem",
      cursor: "pointer",
      padding: "5px 10px",
      display: isMobile && isMobileMenuOpen ? "block" : "none",
    },
  };

  return (
    <>
      {/* Mobile Toggle Button */}
      <button 
        style={styles.mobileToggle}
        onClick={handleMobileMenuClick}
        onMouseEnter={(e) => e.target.style.transform = "scale(1.05)"}
        onMouseLeave={(e) => e.target.style.transform = "scale(1)"}
      >
        {isMobileMenuOpen ? "✕" : "☰"}
      </button>

      {/* Overlay for mobile */}
      <div style={styles.overlay} onClick={handleMobileMenuClick} />

      {/* Sidebar */}
      <aside style={styles.sidebar}>
        <div>
          <div style={styles.sidebarHeader}>
            <div style={styles.brandIcon}>SP</div>
            {(!isMobile || isMobileMenuOpen) && (
              <div style={styles.brandText}>
                <h1 style={styles.brandH1}>SmartPark</h1>
                <span style={styles.brandSpan}>EPMS Core</span>
              </div>
            )}
          </div>
          
          {isMobile && isMobileMenuOpen && (
            <button style={styles.closeIcon} onClick={handleMobileMenuClick}>✕</button>
          )}

          <nav style={styles.sidebarMenu}>
            {menu.map((m) => (
              <Link
                key={m.path}
                to={m.path}
                style={{
                  ...styles.menuLink,
                  ...(location.pathname === m.path ? styles.activeLink : {}),
                  ...(hoveredItem === m.path && (!isMobile || isMobileMenuOpen) ? { background: "rgba(255,255,255,0.1)", transform: "translateX(5px)" } : {}),
                }}
                onMouseEnter={() => setHoveredItem(m.path)}
                onMouseLeave={() => setHoveredItem(null)}
                onClick={handleLinkClick}
              >
                <span style={{ fontSize: "1.2rem", width: "24px" }}>{m.icon}</span>
                {(!isMobile || isMobileMenuOpen) && <span>{m.label}</span>}
              </Link>
            ))}
          </nav>
        </div>
        
        <div style={styles.sidebarFooter}>
          <button 
            onClick={handleLogout} 
            style={styles.logoutBtn}
            onMouseEnter={(e) => {
              e.target.style.background = "rgba(239, 68, 68, 0.3)";
              e.target.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "rgba(239, 68, 68, 0.2)";
              e.target.style.transform = "translateY(0)";
            }}
          >
            🚪 {(!isMobile || isMobileMenuOpen) && "Log Out System"}
          </button>
        </div>
      </aside>
    </>
  );
};

export default Navbar;