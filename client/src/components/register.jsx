// Register Component with API Integration + Redirect

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from '../api.js'
import {toast} from 'react-toastify'

// import "./register.css";
// import logo from "../assets/alankaram.png";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let temp = {};

    if (!form.firstName.trim()) temp.firstName = "First name is required";
    if (!form.lastName.trim()) temp.lastName = "Last name is required";

    if (!form.email) temp.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      temp.email = "Enter a valid email";

    if (!form.phoneNumber) temp.phoneNumber = "Phone number is required";
    else if (!/^[0-9]{10}$/.test(form.phoneNumber))
      temp.phoneNumber = "Enter a valid 10-digit phone number";

    if (!form.password) temp.password = "Password is required";
    else if (form.password.length < 6)
      temp.password = "Password must be at least 6 characters";

    if (!form.confirmPassword)
      temp.confirmPassword = "Confirm password is required";
    else if (form.password !== form.confirmPassword)
      temp.confirmPassword = "Passwords do not match";

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  // 🔥 FINAL API SUBMIT FUNCTION
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);

    try {
      const response = await API.post(
        "/register",
        {
          firstName: form.firstName,
          lastName: form.lastName,
          email: form.email,
          phoneNumber: form.phoneNumber,
          password: form.password,
          confirmPassword:form.confirmPassword
        }
      );

     if (response.status === 201) {
  toast.success("Registration successful!");
  navigate("/login");
}
       else {  
        toast.error(response.data.message || "Registration failed");
      }

    } catch (error) {
      console.error("API Error:", error);

      if (error.response) {
        toast.error(error.response.data.message || "Registration failed");
      } else {
        toast.error("Network error, try again.");
      }
    }

    setLoading(false);
  };

  return (
    <div className="container no-scroll">
      {/* <div className="left">
        <img src={logo} alt="Alankar Homes" className="welcome-image" />
      </div> */}

      <div className="right">
        <div className="form-wrapper">
          <h2>Create Account</h2>
          <form className="register-form" onSubmit={handleSubmit}>
            <div className="row">
              <div className="form-group half">
                <label>First Name</label>
                <input
                  type="text"
                  name="firstName"
                  value={form.firstName}
                  onChange={handleChange}
                  placeholder="Enter first name"
                />
                <p className="error">{errors.firstName}</p>
              </div>

              <div className="form-group half">
                <label>Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  value={form.lastName}
                  onChange={handleChange}
                  placeholder="Enter last name"
                />
                <p className="error">{errors.lastName}</p>
              </div>
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter your email"
              />
              <p className="error">{errors.email}</p>
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="text"
                name="phoneNumber"
                value={form.phoneNumber}
                onChange={handleChange}
                placeholder="Enter phone number"
              />
              <p className="error">{errors.phoneNumber}</p>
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

            <div className="form-group">
              <label>Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm password"
              />
              <p className="error">{errors.confirmPassword}</p>
            </div>

            <p className="login-text">
              Already have an account? <a href="/login">Login</a>
            </p>

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? "Registering..." : "Register"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;
