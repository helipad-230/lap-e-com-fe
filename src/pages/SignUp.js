import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import AuthLayout from "./AuthLayout";

const Signup = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Signup Data:", { username, email,password, role });
    navigate("/"); // go to login
  };

  return (
    <AuthLayout>
      <h2
        style={{
          textAlign: "center",
          marginBottom: 20,
          fontSize: "28px",
          color: "#222",
          fontWeight: 700,
        }}
      >
        Create an Account ✨
      </h2>

      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: 18 }}
      >
        <input
          type="text"
          placeholder="Full Name"
          required
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={inputStyle}
        />

        <input
          type="email"
          placeholder="Email Address"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
        />
        <input
          type="password"
          placeholder="Enter Password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={inputStyle}
        />
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={inputStyle}
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        <button type="submit" style={buttonStyle}>Sign Up</button>

        <p style={{ textAlign: "center", marginTop: 10 }}>
          Already have an account?{" "}
          <Link to="/" style={{ color: "#000dff", fontWeight: "bold" }}>
            Sign in
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
};

const inputStyle = {
  padding: "14px 18px",
  borderRadius: 10,
  border: "1.5px solid #ddd",
  fontSize: 16,
  outline: "none",
  transition: "0.3s",
};

const buttonStyle = {
  background: "#000dff",
  color: "#fff",
  padding: "14px",
  borderRadius: 10,
  border: "none",
  fontSize: "17px",
  fontWeight: "bold",
  cursor: "pointer",
  transition: "0.3s",
  boxShadow: "0 5px 15px rgba(0,13,255,0.4)",
};

export default Signup;
