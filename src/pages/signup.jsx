import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./signup.css";

export const Signup = () => {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "BlueWave | Sign Up";
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    navigate("/login");
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="card-left">
          <div className="overlay">
            <div className="flex-row">
              <img className="logo" alt="BlueWave logo" src="/logo.png" />
              <div className="company-name">BlueWave</div>
            </div>
            <p className="description">
              Join <i>BlueWave</i> and experience innovation that drives success. We help businesses
              grow with reliable, smart, and modern solutions.
            </p>
            <p className="footer-text">© 2025 BlueWave Software Pvt. Ltd. All rights reserved.</p>
          </div>
        </div>

        <div className="card-right">
          <h2 className="title">Sign Up</h2>
          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="signup-name">Full Name</label>
              <input id="signup-name" type="text" placeholder="Full name" required />
            </div>

            <div className="field">
              <label htmlFor="signup-email">Email</label>
              <input id="signup-email" type="email" placeholder="gmail@example.com" required />
            </div>

            <div className="field">
              <label htmlFor="signup-pass">Password</label>
              <input id="signup-pass" type="password" placeholder="••••••••" required />
            </div>

            <div className="field">
              <label htmlFor="signup-pass-confirm">Confirm Password</label>
              <input id="signup-pass-confirm" type="password" placeholder="••••••••" required />
            </div>

            <button type="submit" className="auth-button">Sign Up</button>

            <p className="flex-between">
              <Link className="forget-password" to="/login">Already have an account? Login</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;
