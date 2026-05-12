import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./signup.css";

export const Forgot = () => {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "BlueWave | Forgot Password";
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    navigate("/login");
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
              Forgot your password? Don't worry - at <i>BlueWave</i>, your security and
              trust matter most. Let's help you get back on track.
            </p>
            <p className="footer-text">© 2025 BlueWave Software Pvt. Ltd. All rights reserved.</p>
          </div>
        </div>

        <div className="card-right">
          <h2 className="title">Forgot Password</h2>
          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="forgot-email">Email</label>
              <input id="forgot-email" type="email" placeholder="gmail@example.com" required />
            </div>

            <button type="submit" className="auth-button">Reset Password</button>

            <p className="flex-between">
              <Link className="forget-password" to="/login">Back to Login</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Forgot;
