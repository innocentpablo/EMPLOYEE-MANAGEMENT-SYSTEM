import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { logoutAPI } from "../api/auth";

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [hoveredItem, setHoveredItem] = useState(null);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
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

  const menuItems = [
    { id: 1, path: "/dashboard", name: "Dashboard", icon: "📊", label: "Dashboard" },
    { id: 2, path: "/employee", name: "Employees", icon: "👥", label: "Employees" },
    { id: 3, path: "/department", name: "Departments", icon: "🏢", label: "Department Management" },
    { id: 4, path: "/salary", name: "Salary", icon: "💰", label: "Salary Ledger" },
    { id: 5, path: "/reports", name: "Reports", icon: "📈", label: "Reports & Analytics" },
  ];

  const handleNavigation = (path) => {
    navigate(path);
    if (isMobile) {
      toggleSidebar();
    }
  };

  const styles = {
    sidebar: {
      background: "linear-gradient(180deg, #0f172a 0%, #1e1b4b 100%)",
      height: "100vh",
      width: "100%",
      color: "#ffffff",
      display: "flex",
      flexDirection: "column",
      borderRight: "1px solid rgba(255,255,255,0.1)",
      overflowY: "auto",
      overflowX: "hidden",
      position: "relative",
    },
    logo: {
      padding: "1.5rem",
      borderBottom: "1px solid rgba(255,255,255,0.1)",
      marginBottom: "1rem",
    },
    logoText: {
      fontSize: "1.5rem",
      fontWeight: "800",
      background: "linear-gradient(135deg, #fff 0%, #a78bfa 100%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      marginBottom: "0.25rem",
    },
    logoSlogan: {
      fontSize: "0.7rem",
      color: "#94a3b8",
      marginTop: "0.25rem",
    },
    menu: {
      flex: 1,
      padding: "0 1rem",
    },
    menuItem: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      padding: "0.75rem 1rem",
      marginBottom: "0.5rem",
      borderRadius: "12px",
      cursor: "pointer",
      transition: "all 0.3s ease",
      color: "#cbd5e1",
    },
    menuIcon: {
      fontSize: "1.2rem",
      width: "24px",
    },
    menuText: {
      fontSize: "0.9rem",
      fontWeight: "500",
      whiteSpace: "nowrap",
    },
    activeMenuItem: {
      background: "linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(59, 130, 246, 0.2) 100%)",
      color: "#ffffff",
      borderLeft: "3px solid #f97316",
    },
    footer: {
      padding: "1rem",
      borderTop: "1px solid rgba(255,255,255,0.1)",
      marginTop: "auto",
    },
    userInfo: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      padding: "0.75rem",
      borderRadius: "12px",
      background: "rgba(255,255,255,0.05)",
      transition: "all 0.3s ease",
      cursor: "pointer",
    },
    userAvatar: {
      width: "40px",
      height: "40px",
      borderRadius: "50%",
      background: "linear-gradient(135deg, #f97316, #ea580c)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "1.2rem",
    },
    userName: {
      fontSize: "0.9rem",
      fontWeight: "600",
    },
    userRole: {
      fontSize: "0.7rem",
      color: "#94a3b8",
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
      marginTop: "1rem",
    },
  };

  return (
    <div style={styles.sidebar}>
      <div style={styles.logo}>
        <div style={styles.logoText}>SmartPark</div>
        <div style={styles.logoSlogan}>Enterprise EPMS</div>
      </div>

      <div style={styles.menu}>
        {menuItems.map((item) => (
          <div
            key={item.id}
            style={{
              ...styles.menuItem,
              ...(location.pathname === item.path ? styles.activeMenuItem : {}),
              ...(hoveredItem === item.id && !isMobile ? { background: "rgba(255,255,255,0.1)", transform: "translateX(5px)" } : {}),
            }}
            onMouseEnter={() => setHoveredItem(item.id)}
            onMouseLeave={() => setHoveredItem(null)}
            onClick={() => handleNavigation(item.path)}
          >
            <span style={styles.menuIcon}>{item.icon}</span>
            {isOpen && <span style={styles.menuText}>{item.label}</span>}
          </div>
        ))}
      </div>

      <div style={styles.footer}>
        <div style={styles.userInfo}>
          <div style={styles.userAvatar}>👨‍💼</div>
          {isOpen && (
            <div>
              <div style={styles.userName}>Admin User</div>
              <div style={styles.userRole}>System Administrator</div>
            </div>
          )}
        </div>
        {isOpen && (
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
            🚪 Log Out System
          </button>
        )}
      </div>
    </div>
  );
};

export default Sidebar;