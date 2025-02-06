import React from 'react'
import { LoginStyle } from './LoginStyle';
import admin from "../../../assets/images/admin.jpg";
import google from "../../../assets/images/google.png";
import { Link } from 'react-router-dom';


const Loginpage = () => {
  return (
    <div className={LoginStyle.main}>
    {/* Left Side (Illustration) */}
    <div className={LoginStyle.leftmain}>
      <div className={LoginStyle.left1}>
        <img
          src={admin}
          alt="Admin"
          className={LoginStyle.leftimg}
        />
      </div>
    </div>

    {/* Right Side (Login Form) */}
    <div className={LoginStyle.rightmain}>
      <h2 className={LoginStyle.welcome}>Welcome back!</h2>
      <p className={LoginStyle.details}>Please enter your details</p>

      <form className={LoginStyle.form}>
        <div className={LoginStyle.form1}>
          <label className={LoginStyle.email}>Email</label>
          <input
            type="email"
            className={LoginStyle.emailbox}
            placeholder="Enter your email"
          />
        </div>

        <div className={LoginStyle.passwordiv}>
          <label className={LoginStyle.password}>Password</label>
          <input
            type="password"
            className={LoginStyle.passwordbox}
            placeholder="Enter your password"
          />
        </div>

        <div className={LoginStyle.forgot}>
          <label className={LoginStyle.label}>
            <input type="checkbox" className={LoginStyle.input} />
            <span className={LoginStyle.rememberme}>Remember me</span>
          </label>
          <a href="#" className={LoginStyle.forgotbox}>
            Forgot password?
          </a>
        </div>

        <button
          type="submit"
          className={LoginStyle.submit}
        >
          Log in
        </button>

        <button className={LoginStyle.google}>
          <img src={google} alt="Google" className={LoginStyle.googletext} />
          Log in with Google
        </button>
      </form>

      <p className={LoginStyle.donthaveacc}>
        Don't have an account?{" "}
        <Link to='/Signup'className={LoginStyle.text}>
          Sign up
        </Link>
      </p>
    </div>
  </div>
  )
}

export default Loginpage