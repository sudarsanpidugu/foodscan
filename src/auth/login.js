import React, { useState } from "react";
import Head from "next/head";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <>
     
    <div className="container">
  <div className="login-box">
    <h2>Welcome Back</h2>

    <form>
      <div className="input-box">
        <i className="fas fa-envelope"></i>
        <input type="email" placeholder="Enter your email" />
      </div>

      <div className="input-box">
        <i className="fas fa-lock"></i>
        <input
          type="password"
          id="password"
          placeholder="Enter your password"
        />
        <i className="fas fa-eye eye-icon" id="togglePassword"></i>
      </div>

      <div className="remember-forgot">
        <label>
          <input type="checkbox" /> Remember Me
        </label>

        <a href="#" style={{ color: "#1e3c72" }}>
          Forgot Password?
        </a>
      </div>

      <button type="submit" className="login-btn">
        Login
      </button>
    </form>
  </div>
</div>
    </>
  );
};

export default Login;