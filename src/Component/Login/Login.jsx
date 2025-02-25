import React , { useState } from 'react'
import { LoginStyle } from '../Login/LoginStyle';
import admin from "../../assets/images/login.png";
import google from "../../assets/images/google.png";
import { Link , useNavigate  } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (email === "admin@lookoutline.com" && password === "123456") {
      localStorage.setItem("isAuthenticated", "true");
      alert("Login successful!");
      navigate("/dashboard");
    } else {
      alert("Invalid Credentials!");
    }
  };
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
        type="text"
        placeholder="Enter your email"
        className={LoginStyle.input}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
            </div>

            <div className={LoginStyle.formGroup}>
              <label htmlFor="password" className={LoginStyle.label}>Password</label>
              <input
        type="password"
        placeholder="Enter your password"
        className={LoginStyle.input}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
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

            <button onClick={handleLogin} type="submit" className={LoginStyle.submit}>Login</button>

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
export default Login;