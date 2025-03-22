import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "./AuthContext";
import { LoginStyle } from '../Login/LoginStyle';
import admin from "../../assets/images/login.png";
import google from "../../assets/images/google.png";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const { login } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const response = await fetch("https://lookoutline-backend.onrender.com/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        const token = data.token;
        login(token); 
        setSuccess("Login successful! Redirecting...");
      } else {
        setError(data.message || "Invalid credentials");
      }
    } catch (error) {
      console.error("Login error:", error);
      setError("Network error. Please try again.");
    }
  };

  return (
    <>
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
            {error && (
              <p className="text-center p-2 rounded bg-red-500 text-white">
                {error}
              </p>
            )}
            {success && (
              <p className="text-center p-2 rounded bg-green-500 text-white">
                {success}
              </p>
            )}
            <h2 className={LoginStyle.welcome}>Welcome back!</h2>
            <p className={LoginStyle.details}>Please enter your details</p>

            <form onSubmit={handleLogin} className={LoginStyle.form}>
              <div className={LoginStyle.formGroup}>
                <label htmlFor="email" className={LoginStyle.label}>
                  Email
                </label>
                <input
                  type="text"
                  placeholder="Enter your email"
                  className={LoginStyle.input}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className={LoginStyle.formGroup}>
                <label htmlFor="password" className={LoginStyle.label}>
                  Password
                </label>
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

              <button type="submit" className={LoginStyle.submit}>
                Login
              </button>

              <button className={LoginStyle.google}>
                <img
                  src={google}
                  alt="Google"
                  className={LoginStyle.googleIcon}
                />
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
    </>
  );
};

export default Login;
