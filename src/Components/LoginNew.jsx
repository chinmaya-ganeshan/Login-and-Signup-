
import React, { useState } from "react";
import "./LoginNew.css";
import logo from './img/MSSLogo.png';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons';

const LoginNew = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  const toggleMenu = () => setShowMenu(!showMenu);
  const togglePopup = () => setShowPopup(!showPopup);
  const toggleSignup = (isSignup) => setShowSignup(isSignup);

  return (
    <div className={showPopup ? "show-popup" : ""}>
      <header>
        <nav className="navbar">
          <span className="hamburger-btn material-symbols-rounded" onClick={toggleMenu}>menu</span>
          <a href="#" className="logo">
            <img src={logo} alt="logo" />
            <h2>MSS</h2>
          </a>
          <ul className={`links ${showMenu ? "show-menu" : ""}`}>
            <button className="close-btn material-symbols-rounded" onClick={toggleMenu}>
              <FontAwesomeIcon icon={faXmark} />
            </button>
            <li><a href="#">Home</a></li>
            <li><a href="#">Portfolio</a></li>
            <li><a href="#">Courses</a></li>
            <li><a href="#">About us</a></li>
            <li><a href="#">Contact us</a></li>
          </ul>
          <button className="login-btn" onClick={togglePopup}>LOGIN</button>
        </nav>
      </header>

      <div className="blur-bg-overlay"></div>

      <div className={`form-popup ${showSignup ? "show-signup" : ""}`}>
        <button className="close-btn material-symbols-rounded" onClick={togglePopup}>
          <FontAwesomeIcon icon={faXmark} />
        </button>

        <div className="form-box login">
          <div className="form-details">
            <h2>Welcome Back</h2>
            <p>Please login using your personal information to stay connected with us.</p>
          </div>
          <div className="form-content">
            <h2>LOGIN</h2>
            <form action="#">
              <div className="input-field">
                <input type="text" required />
                <label>Email</label>
              </div>
              <div className="input-field">
                <input type="password" required />
                <label>Password</label>
              </div>
              <a href="#" className="forgot-pass-link">Forgot password?</a>
              <button type="submit">Log In</button>
            </form>
            <div className="bottom-link">
              Don't have an account? <a href="#" onClick={() => toggleSignup(true)} id="signup-link">Signup</a>
            </div>
          </div>
        </div>

        <div className="form-box signup">
          <div className="form-details">
            <h2>Create Account</h2>
            <p>To become a part of our community, please signup using your personal information.</p>
          </div>
          <div className="form-content">
            <h2>SIGNUP</h2>
            <form action="#">
              <div className="input-field">
                <input type="text" required />
                <label>Enter your email</label>
              </div>
              <div className="input-field">
                <input type="password" required />
                <label>Create password</label>
              </div>
              <div className="policy-text">
                <input type="checkbox" id="policy" />
                <label htmlFor="policy">
                  I agree to the <a href="#" className="option">Terms & Conditions</a>
                </label>
              </div>
              <button type="submit">Sign Up</button>
            </form>
            <div className="bottom-link">
              Already have an account? <a href="#" onClick={() => toggleSignup(false)} id="login-link">Login</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginNew;
