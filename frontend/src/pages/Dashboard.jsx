import React, { useState, useEffect } from "react";

const Dashboard = () => {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedPeriod, setSelectedPeriod] = useState("monthly");

  // Handle window resize for responsiveness
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Update current time
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const isMobile = windowWidth <= 480;
  const isTablet = windowWidth > 480 && windowWidth <= 768;

  // Format date and time
  const formattedDate = currentTime.toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
  const formattedTime = currentTime.toLocaleTimeString('en-US', { 
    hour: '2-digit', 
    minute: '2-digit',
    second: '2-digit'
  });

  // Employee Statistics Data
  const employeeStats = {
    total: 284,
    active: 248,
    onLeave: 24,
    terminated: 12,
    newHires: 18,
    departments: 8,
    attendance: 94,
    averageSalary: 875000
  };

  // Department distribution with blue theme colors
  const departments = [
    { name: "IT", count: 45, percentage: 18, color: "#3b82f6" },
    { name: "HR", count: 28, percentage: 11, color: "#60a5fa" },
    { name: "Finance", count: 32, percentage: 13, color: "#2563eb" },
    { name: "Operations", count: 67, percentage: 27, color: "#1d4ed8" },
    { name: "Sales", count: 52, percentage: 21, color: "#0ea5e9" },
    { name: "Maintenance", count: 60, percentage: 24, color: "#06b6d4" }
  ];

  // Recent activities
  const recentActivities = [
    { id: 1, user: "John Doe", action: "New employee onboarded", time: "5 min ago", icon: "➕", type: "success" },
    { id: 2, user: "Jane Smith", action: "Salary updated for 5 employees", time: "1 hour ago", icon: "💰", type: "info" },
    { id: 3, user: "Mike Johnson", action: "Leave request approved", time: "2 hours ago", icon: "✅", type: "warning" },
    { id: 4, user: "Sarah Williams", action: "Department transfer completed", time: "3 hours ago", icon: "🔄", type: "info" },
    { id: 5, user: "Admin", action: "Monthly report generated", time: "5 hours ago", icon: "📊", type: "success" }
  ];

  // Upcoming events
  const upcomingEvents = [
    { id: 1, title: "Payroll Processing", date: "Dec 25, 2024", daysLeft: 3, priority: "high" },
    { id: 2, title: "Performance Review", date: "Dec 28, 2024", daysLeft: 6, priority: "medium" },
    { id: 3, title: "New Hire Orientation", date: "Jan 5, 2025", daysLeft: 14, priority: "low" }
  ];

  // Main metrics with blue theme colors
  const metrics = [
    {
      id: 1,
      label: "Total Employees",
      value: employeeStats.total,
      change: "+8%",
      trend: "up",
      icon: "👥",
      color: "#3b82f6",
      bgColor: "rgba(59, 130, 246, 0.1)",
      borderColor: "rgba(59, 130, 246, 0.3)"
    },
    {
      id: 2,
      label: "Active Workforce",
      value: employeeStats.active,
      change: "+12%",
      trend: "up",
      icon: "✅",
      color: "#60a5fa",
      bgColor: "rgba(96, 165, 250, 0.1)",
      borderColor: "rgba(96, 165, 250, 0.3)"
    },
    {
      id: 3,
      label: "On Leave",
      value: employeeStats.onLeave,
      change: "-5%",
      trend: "down",
      icon: "🏖️",
      color: "#f59e0b",
      bgColor: "rgba(245, 158, 11, 0.1)",
      borderColor: "rgba(245, 158, 11, 0.3)"
    },
    {
      id: 4,
      label: "New Hires",
      value: employeeStats.newHires,
      change: "+23%",
      trend: "up",
      icon: "🎉",
      color: "#0ea5e9",
      bgColor: "rgba(14, 165, 233, 0.1)",
      borderColor: "rgba(14, 165, 233, 0.3)"
    },
    {
      id: 5,
      label: "Avg. Salary (RWF)",
      value: `${(employeeStats.averageSalary / 1000).toFixed(0)}K`,
      change: "+5.2%",
      trend: "up",
      icon: "💵",
      color: "#2563eb",
      bgColor: "rgba(37, 99, 235, 0.1)",
      borderColor: "rgba(37, 99, 235, 0.3)"
    },
    {
      id: 6,
      label: "Attendance Rate",
      value: `${employeeStats.attendance}%`,
      change: "+2%",
      trend: "up",
      icon: "📈",
      color: "#06b6d4",
      bgColor: "rgba(6, 182, 212, 0.1)",
      borderColor: "rgba(6, 182, 212, 0.3)"
    }
  ];

  const styles = {
    appContainer: {
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 25%, #3b82f6 50%, #1e3a8a 75%, #0f172a 100%)",
      overflowX: "hidden",
      width: "100%",
      paddingBottom: "2rem",
    },
    mainContent: {
      padding: isMobile ? "1rem" : isTablet ? "1.5rem" : "2rem",
      maxWidth: "1400px",
      margin: "0 auto",
      width: "100%",
      boxSizing: "border-box",
    },
    // Welcome Header
    welcomeHeader: {
      background: "linear-gradient(135deg, rgba(59, 130, 246, 0.15) 0%, rgba(96, 165, 250, 0.15) 100%)",
      borderRadius: "20px",
      padding: isMobile ? "1.5rem" : "2rem",
      marginBottom: "2rem",
      backdropFilter: "blur(10px)",
      border: "1px solid rgba(59, 130, 246, 0.3)",
      boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
    },
    welcomeTitle: {
      fontSize: isMobile ? "1.5rem" : isTablet ? "2rem" : "2.5rem",
      fontWeight: "800",
      background: "linear-gradient(135deg, #fff 0%, #93c5fd 50%, #60a5fa 100%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      marginBottom: "0.5rem",
    },
    welcomeSubtitle: {
      color: "#bfdbfe",
      fontSize: isMobile ? "0.8rem" : "0.9rem",
    },
    dateTimeRow: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: "1rem",
      flexWrap: "wrap",
      gap: "0.5rem",
    },
    dateText: {
      color: "#93c5fd",
      fontSize: "0.85rem",
    },
    timeText: {
      color: "#60a5fa",
      fontSize: "0.85rem",
      fontWeight: "600",
    },
    periodSelector: {
      display: "flex",
      gap: "0.5rem",
      background: "rgba(0,0,0,0.2)",
      padding: "0.25rem",
      borderRadius: "12px",
    },
    periodBtn: {
      padding: "0.4rem 1rem",
      background: "transparent",
      border: "none",
      borderRadius: "8px",
      color: "#bfdbfe",
      cursor: "pointer",
      fontSize: "0.8rem",
      transition: "all 0.3s ease",
    },
    activePeriodBtn: {
      background: "rgba(59, 130, 246, 0.4)",
      color: "#ffffff",
    },
    // Metrics Grid
    metricsGrid: {
      display: "grid",
      gridTemplateColumns: isMobile 
        ? "1fr" 
        : isTablet 
        ? "repeat(2, 1fr)" 
        : "repeat(3, 1fr)",
      gap: "1rem",
      marginBottom: "2rem",
    },
    metricCard: {
      background: "#000000",
      backdropFilter: "blur(10px)",
      borderRadius: "16px",
      padding: "1.25rem",
      transition: "all 0.3s ease",
      cursor: "pointer",
      border: "1px solid rgba(59, 130, 246, 0.3)",
      position: "relative",
      overflow: "hidden",
      boxShadow: "0 4px 20px rgba(0,0,0,0.5)",
    },
    metricHeader: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "1rem",
    },
    metricIcon: {
      fontSize: "2rem",
    },
    metricTrend: {
      fontSize: "0.75rem",
      fontWeight: "600",
      padding: "0.25rem 0.5rem",
      borderRadius: "20px",
    },
    trendUp: {
      background: "rgba(16, 185, 129, 0.2)",
      color: "#10b981",
    },
    trendDown: {
      background: "rgba(239, 68, 68, 0.2)",
      color: "#ef4444",
    },
    metricLabel: {
      color: "#93c5fd",
      fontSize: "0.75rem",
      textTransform: "uppercase",
      letterSpacing: "1px",
      marginBottom: "0.5rem",
    },
    metricValue: {
      color: "#ffffff",
      fontSize: "1.75rem",
      fontWeight: "800",
      marginBottom: "0.5rem",
    },
    metricProgress: {
      height: "3px",
      background: "rgba(255,255,255,0.1)",
      borderRadius: "2px",
      marginTop: "0.5rem",
      overflow: "hidden",
    },
    metricProgressFill: {
      height: "100%",
      transition: "width 0.3s ease",
    },
    // Two Column Layout
    twoColumnLayout: {
      display: "grid",
      gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
      gap: "1.5rem",
      marginBottom: "1.5rem",
    },
    // Section Styles
    section: {
      background: "#000000",
      backdropFilter: "blur(10px)",
      borderRadius: "16px",
      padding: "1.25rem",
      border: "1px solid rgba(59, 130, 246, 0.3)",
      boxShadow: "0 4px 20px rgba(0,0,0,0.5)",
    },
    sectionTitle: {
      color: "#ffffff",
      fontSize: "1.1rem",
      fontWeight: "700",
      marginBottom: "1rem",
      display: "flex",
      alignItems: "center",
      gap: "0.5rem",
    },
    // Department List
    departmentList: {
      display: "flex",
      flexDirection: "column",
      gap: "1rem",
    },
    departmentItem: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0.5rem",
      borderRadius: "8px",
      transition: "background 0.3s ease",
      background: "rgba(255,255,255,0.05)",
    },
    departmentInfo: {
      display: "flex",
      alignItems: "center",
      gap: "0.75rem",
    },
    departmentColor: {
      width: "10px",
      height: "10px",
      borderRadius: "50%",
    },
    departmentName: {
      color: "#e0e7ff",
      fontSize: "0.9rem",
    },
    departmentStats: {
      display: "flex",
      alignItems: "center",
      gap: "1rem",
    },
    departmentCount: {
      color: "#ffffff",
      fontSize: "0.9rem",
      fontWeight: "600",
    },
    departmentPercentage: {
      color: "#93c5fd",
      fontSize: "0.8rem",
    },
    // Activity List
    activityList: {
      display: "flex",
      flexDirection: "column",
      gap: "1rem",
    },
    activityItem: {
      display: "flex",
      alignItems: "center",
      gap: "0.75rem",
      padding: "0.5rem",
      borderRadius: "8px",
      transition: "background 0.3s ease",
      cursor: "pointer",
      background: "rgba(255,255,255,0.05)",
    },
    activityIcon: {
      width: "32px",
      height: "32px",
      borderRadius: "8px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "1rem",
    },
    activityContent: {
      flex: 1,
    },
    activityUser: {
      color: "#ffffff",
      fontSize: "0.85rem",
      fontWeight: "600",
      marginBottom: "0.2rem",
    },
    activityAction: {
      color: "#bfdbfe",
      fontSize: "0.75rem",
    },
    activityTime: {
      color: "#60a5fa",
      fontSize: "0.7rem",
    },
    // Events
    eventList: {
      display: "flex",
      flexDirection: "column",
      gap: "0.75rem",
    },
    eventItem: {
      padding: "0.75rem",
      borderRadius: "10px",
      background: "rgba(255,255,255,0.05)",
      border: "1px solid rgba(59, 130, 246, 0.3)",
    },
    eventTitle: {
      color: "#ffffff",
      fontSize: "0.9rem",
      fontWeight: "600",
      marginBottom: "0.25rem",
    },
    eventDate: {
      color: "#93c5fd",
      fontSize: "0.7rem",
      marginBottom: "0.25rem",
    },
    eventDays: {
      fontSize: "0.7rem",
      fontWeight: "600",
    },
    priorityHigh: { color: "#ef4444" },
    priorityMedium: { color: "#f59e0b" },
    priorityLow: { color: "#10b981" },
  };

  const handleCardMouseEnter = (id) => {
    setHoveredCard(id);
  };

  const handleCardMouseLeave = () => {
    setHoveredCard(null);
  };

  // Add animations
  useEffect(() => {
    const styleSheet = document.createElement("style");
    styleSheet.textContent = `
      @keyframes fadeInUp {
        from {
          opacity: 0;
          transform: translateY(20px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      
      .fade-in {
        animation: fadeInUp 0.6s ease-out forwards;
      }
      
      .metric-card:hover {
        transform: translateY(-5px);
        border-color: rgba(59, 130, 246, 0.6);
        box-shadow: 0 10px 30px rgba(0,0,0,0.6);
      }
      
      .activity-item:hover {
        background: rgba(59, 130, 246, 0.15);
        transform: translateX(5px);
      }
      
      .department-item:hover {
        background: rgba(59, 130, 246, 0.1);
        transform: scale(1.02);
      }
    `;
    document.head.appendChild(styleSheet);
    
    return () => {
      document.head.removeChild(styleSheet);
    };
  }, []);

  return (
    <div style={styles.appContainer}>
      <main style={styles.mainContent}>
        {/* Welcome Section */}
        <div className="fade-in" style={styles.welcomeHeader}>
          <div style={styles.welcomeTitle}>
            Welcome back, Admin
          </div>
          <div style={styles.welcomeSubtitle}>
            Here's what's happening with your workforce today
          </div>
          <div style={styles.dateTimeRow}>
            <span style={styles.dateText}>{formattedDate}</span>
            <div style={styles.periodSelector}>
              <button 
                style={{...styles.periodBtn, ...(selectedPeriod === "daily" ? styles.activePeriodBtn : {})}}
                onClick={() => setSelectedPeriod("daily")}
              >
                Daily
              </button>
              <button 
                style={{...styles.periodBtn, ...(selectedPeriod === "weekly" ? styles.activePeriodBtn : {})}}
                onClick={() => setSelectedPeriod("weekly")}
              >
                Weekly
              </button>
              <button 
                style={{...styles.periodBtn, ...(selectedPeriod === "monthly" ? styles.activePeriodBtn : {})}}
                onClick={() => setSelectedPeriod("monthly")}
              >
                Monthly
              </button>
            </div>
            <span style={styles.timeText}>{formattedTime}</span>
          </div>
        </div>

        {/* Metrics Grid - 6 cards with black background */}
        <div style={styles.metricsGrid}>
          {metrics.map((metric) => (
            <div
              key={metric.id}
              className="metric-card"
              style={{
                ...styles.metricCard,
                ...(hoveredCard === metric.id ? { transform: "translateY(-5px)" } : {}),
                borderColor: metric.borderColor,
              }}
              onMouseEnter={() => handleCardMouseEnter(metric.id)}
              onMouseLeave={handleCardMouseLeave}
            >
              <div style={styles.metricHeader}>
                <span style={styles.metricIcon}>{metric.icon}</span>
                <span style={{...styles.metricTrend, ...(metric.trend === "up" ? styles.trendUp : styles.trendDown)}}>
                  {metric.change}
                </span>
              </div>
              <div style={styles.metricLabel}>{metric.label}</div>
              <div style={styles.metricValue}>{metric.value}</div>
              <div style={styles.metricProgress}>
                <div style={{...styles.metricProgressFill, width: `${Math.min(100, parseInt(metric.value) || 75)}%`, background: metric.color}}></div>
              </div>
            </div>
          ))}
        </div>

        {/* Two Column Layout with black sections */}
        <div style={styles.twoColumnLayout}>
          {/* Department Distribution */}
          <div className="fade-in" style={styles.section}>
            <div style={styles.sectionTitle}>
              <span>🏢</span>
              <span>Department Distribution</span>
            </div>
            <div style={styles.departmentList}>
              {departments.map((dept, idx) => (
                <div key={idx} className="department-item" style={styles.departmentItem}>
                  <div style={styles.departmentInfo}>
                    <div style={{...styles.departmentColor, background: dept.color}}></div>
                    <span style={styles.departmentName}>{dept.name}</span>
                  </div>
                  <div style={styles.departmentStats}>
                    <span style={styles.departmentCount}>{dept.count}</span>
                    <span style={styles.departmentPercentage}>{dept.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activities */}
          <div className="fade-in" style={styles.section}>
            <div style={styles.sectionTitle}>
              <span>🔄</span>
              <span>Recent Activities</span>
            </div>
            <div style={styles.activityList}>
              {recentActivities.map((activity) => (
                <div key={activity.id} className="activity-item" style={styles.activityItem}>
                  <div style={{...styles.activityIcon, background: `rgba(${activity.type === "success" ? "59,130,246" : activity.type === "info" ? "96,165,250" : "245,158,11"}, 0.2)`}}>
                    {activity.icon}
                  </div>
                  <div style={styles.activityContent}>
                    <div style={styles.activityUser}>{activity.user}</div>
                    <div style={styles.activityAction}>{activity.action}</div>
                  </div>
                  <div style={styles.activityTime}>{activity.time}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Upcoming Events Section with black background */}
        <div className="fade-in" style={styles.section}>
          <div style={styles.sectionTitle}>
            <span>📅</span>
            <span>Upcoming Events & Deadlines</span>
          </div>
          <div style={styles.eventList}>
            {upcomingEvents.map((event) => (
              <div key={event.id} style={styles.eventItem}>
                <div style={styles.eventTitle}>{event.title}</div>
                <div style={styles.eventDate}>📅 {event.date}</div>
                <div style={{...styles.eventDays, ...styles[`priority${event.priority.charAt(0).toUpperCase() + event.priority.slice(1)}`]}}>
                  ⏰ {event.daysLeft} days remaining
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;