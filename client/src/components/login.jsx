import React, { useState } from "react";
// import "./login.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
// import logo from "../assets/alankaram.png";
import API from "../api.js"

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    identifier: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let temp = {};

    if (!form.identifier.trim())
      temp.identifier = "Email or phone number is required";

    if (!form.password.trim())
      temp.password = "Password is required";

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  const handlePasswordLogin = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);

    try {
      const response = await API.post(
        "/login",
        {
          identifier: form.identifier,
          password: form.password,
        }
      );

      if (response.data.success) {
        alert("Login Successful");

        localStorage.setItem("token", response.data.token);
        localStorage.setItem("role", response.data.role);

        if (response.data.role === "admin") {
          navigate("/admin-dashboard");
        } else {
          navigate("/customer-dashboard");
        }
      }
    } catch (error) {
      alert(error.response?.data?.message || "Login failed"); 
    }

    setLoading(false);
  };

  return (
    <div className="login-container">
      <p>uday Kiran</p>
      {/* <div className="left">
        <img src={logo} alt="Alankar Homes" className="welcome-image" />
      </div> */}

      <div className="right">
        <div className="login-wrapper">
          <h2>Login</h2>

          <form onSubmit={handlePasswordLogin} className="login-form">

            <div className="form-group">
              <label>Email / Phone</label>
              <input
                type="text"
                name="identifier"
                value={form.identifier}
                onChange={handleChange}
                placeholder="Enter email or phone"
              />
              <p className="error">{errors.identifier}</p>
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Enter password"
              />
              <p className="error">{errors.password}</p>
            </div>

            <p className="forgot-text">
              <span
                className="link-btn"
                onClick={() => navigate("/forgot-password")}
              >
                Forgot Password?
              </span>
            </p>

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>

            <p className="register-text">
              Don't have an account?{" "}
              <span className="link-btn" onClick={() => navigate("/")}>
                Register
              </span>
            </p>

          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
