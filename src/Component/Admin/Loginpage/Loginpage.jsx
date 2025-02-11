import React from 'react'
import { LoginStyle } from './LoginStyle';
import admin from "../../../assets/images/admin.jpg";
import google from "../../../assets/images/google.png";
import { Link } from 'react-router-dom';

function LoginPage() {
  return (
    <div className={LoginStyle.main}>
      <div className={LoginStyle.container}>
        <div className={LoginStyle.leftmain}>
          <img
            src={admin}
            alt="Office workspace"
            className={LoginStyle.leftimg}
          />
        </div>

        <div className={LoginStyle.rightmain}>
          <h2 className={LoginStyle.welcome}>Welcome back!</h2>
          <p className={LoginStyle.details}>Please enter your details</p>

          <form className={LoginStyle.form}>
            <div className={LoginStyle.formGroup}>
              <label htmlFor="email" className={LoginStyle.label}>Email</label>
              <input
                id="email"
                type="email"
                className={LoginStyle.input}
                placeholder="Enter your email"
              />
            </div>

            <div className={LoginStyle.formGroup}>
              <label htmlFor="password" className={LoginStyle.label}>Password</label>
              <input
                id="password"
                type="password"
                className={LoginStyle.input}
                placeholder="Enter your password"
              />
            </div>

            <div className={LoginStyle.forgot}>
              <label className={LoginStyle.checkbox}>
                <input
                  type="checkbox"
                  className={LoginStyle.checkboxInput}
                />
                <span className={LoginStyle.rememberme}>Remember me</span>
              </label>
              <a href="#" className={LoginStyle.forgotLink}>
                Forgot password?
              </a>
            </div>

            <button type="submit" className={LoginStyle.submit}>
              Log in
            </button>

            <button className={LoginStyle.google}>
          <img src={google} alt="Google" className={LoginStyle.googleIcon} />
          Log in with Google
        </button>

          </form>

          <p className={LoginStyle.signup}>
            Don't have an account?{" "}
            <Link to="/signup" className={LoginStyle.signupLink}>
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
export default LoginPage;
