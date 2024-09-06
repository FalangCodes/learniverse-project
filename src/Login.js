import React from "react";
import Footer from "./Footer";
import Hack from "./Hack";
import './Login.css'; // Import CSS if needed

function Login() {
  return (
    <div>
      <Hack />
      <h1 className="main-heading">Learniverse</h1>
      <div className="login-container">
        <form className="login-form">
          <h2>Log In</h2>
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" required />

          <label htmlFor="password">Password</label>
          <input type="password" id="password" name="password" required />

          <div className="remember">
            <input type="checkbox" id="remember" name="remember" />
            <label htmlFor="remember">Remember me</label>
          </div>

          <button type="submit">Log In</button>

          <p className="btn-or">or</p>

          <button type="button" className="confirm-btn">Log In with Email</button>
        </form>
      </div>
      <Footer />
    </div>
  );
}

export default Login;
