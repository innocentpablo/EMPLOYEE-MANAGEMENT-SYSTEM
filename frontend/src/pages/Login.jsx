import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginAPI } from "../api/auth";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(false);

    const cleanUsername = username.trim();
    const cleanPassword = password.trim();

    try {
      setLoading(true);
      const res = await loginAPI({ username: cleanUsername, password: cleanPassword });
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid credentials format");
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    loginPage: {
      position: "fixed",
      top: 0,
      left: 0,
      width: "100vw",
      height: "100vh",
      background: "linear-gradient(135deg, #1c0f00 0%, #3b1c00 25%, #7c2d12 50%, #3b1c00 75%, #1c0f00 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 9999,
      fontFamily: "sans-serif",
      boxSizing: "border-box",
      padding: "20px"
    },
    loginCard: {
      background: "#ffffff",
      border: "1px solid #fed7aa",
      width: "100%",
      maxWidth: "400px",
      borderRadius: "20px",
      padding: "40px 32px",
      boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.3)"
    },
    logoSuite: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      marginBottom: "32px"
    },
    logoBadge: {
      background: "linear-gradient(135deg, #f97316, #ea580c)",
      color: "#ffffff",
      fontWeight: "900",
      fontSize: "20px",
      padding: "8px 14px",
      borderRadius: "12px",
      marginBottom: "12px",
      boxShadow: "0 10px 15px -3px rgba(249, 115, 22, 0.3)"
    },
    logoTitle: {
      color: "#1e3a8a",
      fontSize: "22px",
      fontWeight: "900",
      margin: 0,
      letterSpacing: "-0.5px"
    },
    alertBox: {
      backgroundColor: "rgba(239, 68, 68, 0.1)",
      borderLeft: "4px solid #ef4444",
      color: "#dc2626",
      padding: "12px",
      borderRadius: "0 8px 8px 0",
      marginBottom: "24px",
      fontSize: "12px",
      fontWeight: "bold",
      textTransform: "uppercase"
    },
    fieldGroup: {
      marginBottom: "20px"
    },
    fieldLabel: {
      display: "block",
      fontSize: "11px",
      fontWeight: "700",
      color: "#c2410c",
      textTransform: "uppercase",
      marginBottom: "8px",
      letterSpacing: "1px"
    },
    fieldInput: {
      width: "100%",
      backgroundColor: "#fef3c7",
      border: "1px solid #fed7aa",
      padding: "12px 16px",
      borderRadius: "12px",
      color: "#1e3a8a",
      fontSize: "14px",
      boxSizing: "border-box",
      transition: "all 0.3s ease"
    },
    actionBtn: {
      width: "100%",
      background: "linear-gradient(135deg, #f97316, #ea580c)",
      color: "#ffffff",
      fontWeight: "900",
      textTransform: "uppercase",
      fontSize: "12px",
      letterSpacing: "1.5px",
      padding: "14px",
      border: "none",
      borderRadius: "12px",
      cursor: "pointer",
      marginTop: "10px",
      boxShadow: "0 10px 15px -3px rgba(249, 115, 22, 0.3)",
      transition: "all 0.3s ease"
    }
  };

  return (
    <div style={styles.loginPage}>
      <div style={styles.loginCard}>
        
        {/* Logo n'Umutwe wa Form */}
        <div style={styles.logoSuite}>
          <div style={styles.logoBadge}>SP</div>
          <h2 style={styles.logoTitle}>SmartPark System Access</h2>
        </div>

        {/* Akasanduku k'amakosa */}
        {error && (
          <div style={styles.alertBox}>
            ⚠️ {error}
          </div>
        )}

        {/* Imiterere y'Injirana */}
        <form onSubmit={handleSubmit} autoComplete="off">
          <div style={styles.fieldGroup}>
            <label style={styles.fieldLabel}>Username</label>
            <input
              type="text"
              autoComplete="one-time-code"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              placeholder="e.g. admin"
              style={styles.fieldInput}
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

          <div style={styles.fieldGroup}>
            <label style={styles.fieldLabel}>Password</label>
            <input
              type="password"
              autoComplete="one-time-code"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••"
              style={styles.fieldInput}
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
            disabled={loading}
            style={styles.actionBtn}
            onMouseEnter={(e) => {
              e.target.style.transform = "translateY(-2px)";
              e.target.style.boxShadow = "0 15px 20px -3px rgba(249, 115, 22, 0.4)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "0 10px 15px -3px rgba(249, 115, 22, 0.3)";
            }}
          >
            {loading ? "Verifying..." : "Sign In Portal"}

  username: pablo 
  password:pablo123         
          </button>
        </form>

      </div>
    </div>
  );
};

export default Login;