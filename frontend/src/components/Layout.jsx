import React, { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth > 768);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
      if (window.innerWidth > 768) {
        setSidebarOpen(true);
      } else {
        setSidebarOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const isMobile = windowWidth <= 768;

  const styles = {
    layout: {
      display: "flex",
      minHeight: "100vh",
      background: "#ffffff",
      position: "relative",
    },
    sidebarWrapper: {
      width: sidebarOpen ? (isMobile ? "280px" : "280px") : "0",
      transition: "width 0.3s ease",
      overflow: "hidden",
      position: "fixed",
      zIndex: 1000,
      height: "100vh",
      left: 0,
      top: 0,
      boxShadow: sidebarOpen ? "2px 0 10px rgba(0,0,0,0.1)" : "none",
    },
    mainContent: {
      flex: 1,
      marginLeft: isMobile ? "0" : (sidebarOpen ? "280px" : "0"),
      transition: "margin-left 0.3s ease",
      width: "100%",
      minHeight: "100vh",
      overflowY: "auto",
      overflowX: "hidden",
    },
    contentArea: {
      padding: isMobile ? "1rem" : "1.5rem",
      marginTop: isMobile ? "60px" : "0",
    },
    overlay: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: "rgba(0,0,0,0.5)",
      backdropFilter: "blur(4px)",
      zIndex: 999,
      display: sidebarOpen && isMobile ? "block" : "none",
      transition: "all 0.3s ease",
    },
    menuButton: {
      position: "fixed",
      top: "15px",
      left: "15px",
      zIndex: 1001,
      background: "linear-gradient(135deg, #f97316, #ea580c)",
      border: "none",
      borderRadius: "12px",
      color: "#ffffff",
      fontSize: "1.2rem",
      cursor: "pointer",
      padding: "10px 12px",
      display: isMobile ? "flex" : "none",
      alignItems: "center",
      justifyContent: "center",
      boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
      transition: "all 0.3s ease",
    },
  };

  return (
    <div style={styles.layout}>
      {/* Mobile Menu Button */}
      <button 
        style={styles.menuButton}
        onClick={toggleSidebar}
        onMouseEnter={(e) => e.target.style.transform = "scale(1.05)"}
        onMouseLeave={(e) => e.target.style.transform = "scale(1)"}
      >
        {sidebarOpen ? "✕" : "☰"}
      </button>

      {/* Overlay for mobile */}
      <div style={styles.overlay} onClick={toggleSidebar} />

      {/* Sidebar - Fixed position */}
      <div style={styles.sidebarWrapper}>
        <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
      </div>

      {/* Main Content - Scrollable */}
      <main style={styles.mainContent}>
        <div style={styles.contentArea}>
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;