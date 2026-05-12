import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./signup.css";

export const Login = () => {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "BlueWave | Login";
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    navigate("/");
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="card-left">
          <div className="overlay" aria-hidden="true"></div>
          <div className="card-left-content">
            <div className="flex-row">
              <img className="logo" alt="BlueWave logo" src="/logo.svg" />
              <div className="company-name">BlueWave</div>
            </div>
            <p className="description">
              Powering next-gen software solutions with speed, precision, and style. At
              <i> BlueWave</i>, we build reliable and smart digital products that help
              businesses grow faster.
            </p>
            <p className="footer-text">© 2025 BlueWave Software Pvt. Ltd. All rights reserved.</p>
          </div>
        </div>

        <div className="card-right">
          <h2 className="title">Login</h2>
          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="login-email">Email</label>
              <input id="login-email" type="email" placeholder="gmail@example.com" required />
            </div>

            <div className="field">
              <label htmlFor="login-pass">Password</label>
              <input id="login-pass" type="password" placeholder="••••••••" required />
            </div>

            <button type="submit" className="auth-button">Login</button>

            <p className="flex-between">
              <Link className="forget-password" to="/forgot">Forgot Password?</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
