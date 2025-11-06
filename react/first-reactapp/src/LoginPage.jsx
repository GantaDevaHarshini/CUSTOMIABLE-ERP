import React from "react";
import "./LoginPage.css";

const LoginPage = () => {
  return (
    <div className="login-wrapper">
      <form action="mainerp.html">
        <div className="parent">
          <label htmlFor="username">Username</label>
          <input
            type="number"
            id="username"
            placeholder="Enter User name"
            required
          />

          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            placeholder="Enter Password"
            required
          />

          <div className="remember-container">
            <input
              type="checkbox"
              id="rememberme"
              name="rememberme"
              value="rememberme"
            />
            <label htmlFor="rememberme">Remember me</label>
          </div>

          <img src="captcha.png" alt="error" width="100" height="60" />
          <input type="text" placeholder="Enter verification code" required />

          <a href="#forgotpass">Forgot Password?</a>
          <a href="#parentreg">Parent Registration?</a>
          <a href="#mfareg">MFA Registration?</a>

          <button type="submit">Login</button>
        </div>
        <h5>&copy; Copyright 2019 by K L Deemed to be University</h5>
      </form>
    </div>
  );
};

export default LoginPage;
