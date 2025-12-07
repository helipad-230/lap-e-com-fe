import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("user");

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    login(username, role);

    if (role === "admin") navigate("/admin/dashboard");
    else navigate("/dashboard");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #6b73ff 0%, #000dff 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          background: "#fff",
          padding: "40px 30px",
          borderRadius: "16px",
          boxShadow: "0 10px 25px rgba(0, 0, 0, 0.15)",
          width: "100%",
          maxWidth: "420px",
          display: "flex",
          flexDirection: "column",
          gap: "22px",
          boxSizing: "border-box",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "5px",
            color: "#333",
            fontSize: "26px",
            fontWeight: "600",
          }}
        >
          Login to Your Account
        </h2>

        {/* USERNAME */}
        <input
          type="text"
          placeholder="Enter Email or Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          style={{
            ...inputStyle,
          }}
        />

        {/* PASSWORD */}
        <div style={{ width: "100%", position: "relative" }}>
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{
              ...inputStyle,
              paddingRight: "50px",
            }}
          />

          <span
            onClick={() => setShowPassword(!showPassword)}
            style={{
              position: "absolute",
              right: 15,
              top: "50%",
              transform: "translateY(-50%)",
              cursor: "pointer",
              fontSize: "18px",
              color: "#555",
            }}
          >
            {showPassword ? "👁️" : "👁️‍🗨️"}
          </span>
        </div>

        {/* ROLE DROPDOWN */}
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={{
            ...inputStyle,
            appearance: "none",
            cursor: "pointer",
          }}
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        {/* LOGIN BUTTON */}
        <button
          type="submit"
          style={{
            ...loginButtonStyle,
          }}
        >
          Login
        </button>
        <div style={{display:'flex',justifyContent:'center'}}>  <h3>--------------OR--------------</h3></div>
      
        {/* SIGNUP BUTTON */}
        <button
          type="button"
          onClick={() => navigate("/auth-signup")}
          style={{
            ...signupButtonStyle,
          }}
        >
          Create New Account
        </button>
      </form>
    </div>
  );
};

/* INPUT STYLING FIXED HERE */
const inputStyle = {
  width: "100%",
  padding: "14px 18px",
  borderRadius: "10px",
  border: "1.5px solid #ddd",
  backgroundColor: "#eef3ff",
  fontSize: "16px",
  outline: "none",
  boxSizing: "border-box", // IMPORTANT FIX
  transition: "0.3s",
};

const loginButtonStyle = {
  background: "linear-gradient(135deg, #6b73ff, #5a63f2)",
  color: "white",
  padding: "14px",
  borderRadius: "10px",
  border: "none",
  textAlign: "center",
  fontWeight: "bold",
  fontSize: "16px",
  cursor: "pointer",
  transition: "0.3s",
  boxShadow: "0 4px 12px rgba(107, 115, 255, 0.5)",
};

const signupButtonStyle = {
  background: "#fff",
  color: "#6b73ff",
  padding: "14px",
  borderRadius: "10px",
  border: "2px solid #6b73ff",
  textAlign: "center",
  fontWeight: "bold",
  fontSize: "16px",
  cursor: "pointer",
  transition: "0.3s",
};

export default Login;
