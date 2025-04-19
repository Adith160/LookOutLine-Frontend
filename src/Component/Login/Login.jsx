// import { useState } from "react";
// import { Link } from "react-router-dom";
// import { useAuth } from "./AuthContext";
// import { LoginStyle } from "../Login/LoginStyle";
// import admin from "../../assets/images/login.png";
// import google from "../../assets/images/google.png";

// const Login = () => {
//   const backendUrl = import.meta.env.VITE_BACKEND_URL;
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [validationErrors, setValidationErrors] = useState({
//     email: "",
//     password: "",
//   });

//   const { login } = useAuth();

//   const validateForm = () => {
//     let isValid = true;
//     const newValidationErrors = {
//       email: "",
//       password: "",
//     };

//     if (!email.trim()) {
//       newValidationErrors.email = "Email is required";
//       isValid = false;
//     } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email)) {
//       newValidationErrors.email = "Invalid email address";
//       isValid = false;
//     }

//     if (!password.trim()) {
//       newValidationErrors.password = "Password is required";
//       isValid = false;
//     }

//     setValidationErrors(newValidationErrors);
//     return isValid;
//   };

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setError("");
//     setSuccess("");

//     if (!validateForm()) {
//       return;
//     }

//     try {
//       const response = await fetch(`${backendUrl}/api/auth/login`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         credentials: "include",
//         body: JSON.stringify({ email, password }),
//       });

//       const data = await response.json();

//       if (response.ok) {
//         login({ data });
//         setSuccess("Login successful! Redirecting...");
//       } else {
//         setError(data.message || "Invalid credentials");
//       }
//     } catch (error) {
//       console.error("Login error:", error);
//       setError("Network error. Please try again.");
//     }
//   };

//   const handleGoogleLogin = () => {
//     window.open(`${backendUrl}/api/google`, "_self");
//   };

//   return (
//     <>
//       <div className={LoginStyle.main}>
//         <div className={LoginStyle.container}>
//           <div className={LoginStyle.leftmain}>
//             <img
//               src={admin}
//               alt="Office workspace"
//               className={LoginStyle.leftimg}
//             />
//           </div>

//           <div className={LoginStyle.rightmain}>
//             {error && (
//               <p className="text-center p-2 rounded bg-red-500 text-white">
//                 {error}
//               </p>
//             )}
//             {success && (
//               <p className="text-center p-2 rounded bg-green-500 text-white">
//                 {success}
//               </p>
//             )}
//             <h2 className={LoginStyle.welcome}>Welcome back!</h2>
//             <p className={LoginStyle.details}>Please enter your details</p>

//             <form onSubmit={handleLogin} className={LoginStyle.form}>
//               <div className={LoginStyle.formGroup}>
//                 <label htmlFor="email" className={LoginStyle.label}>
//                   Email
//                 </label>
//                 <input
//                   type="email"
//                   id="email"
//                   placeholder="Enter your email"
//                   className={`${LoginStyle.input} ${
//                     validationErrors.email ? "border-red-500" : ""
//                   }`}
//                   value={email}
//                   onChange={(e) => {
//                     setEmail(e.target.value);
//                     if (validationErrors.email) {
//                       setValidationErrors({
//                         ...validationErrors,
//                         email: "",
//                       });
//                     }
//                   }}
//                 />
//                 {validationErrors.email && (
//                   <p className="text-red-500 text-sm mt-1">
//                     {validationErrors.email}
//                   </p>
//                 )}
//               </div>

//               <div className={LoginStyle.formGroup}>
//                 <label htmlFor="password" className={LoginStyle.label}>
//                   Password
//                 </label>
//                 <input
//                   type="password"
//                   id="password"
//                   placeholder="Enter your password"
//                   className={`${LoginStyle.input} ${
//                     validationErrors.password ? "border-red-500" : ""
//                   }`}
//                   value={password}
//                   onChange={(e) => {
//                     setPassword(e.target.value);
//                     if (validationErrors.password) {
//                       setValidationErrors({
//                         ...validationErrors,
//                         password: "",
//                       });
//                     }
//                   }}
//                 />
//                 {validationErrors.password && (
//                   <p className="text-red-500 text-sm mt-1">
//                     {validationErrors.password}
//                   </p>
//                 )}
//               </div>

//               <div className={LoginStyle.forgot}>
//                 <label className={LoginStyle.checkbox}>
//                   <input type="checkbox" className={LoginStyle.checkboxInput} />
//                   <span className={LoginStyle.rememberme}>Remember me</span>
//                 </label>
//                 <Link to="/forgot-password" className={LoginStyle.forgotLink}>
//                   Forgot password?
//                 </Link>
//               </div>

//               <button type="submit" className={LoginStyle.submit}>
//                 Login
//               </button>

//               <button
//                 type="button"
//                 className={LoginStyle.google}
//                 onClick={handleGoogleLogin}
//               >
//                 <img
//                   src={google}
//                   alt="Google"
//                   className={LoginStyle.googleIcon}
//                 />
//                 Log in with Google
//               </button>
//             </form>

//             <p className={LoginStyle.signup}>
//               Don&apos;t have an account?{" "}
//               <Link to="/signup" className={LoginStyle.signupLink}>
//                 Sign up
//               </Link>
//             </p>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Login;



import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "./AuthContext";
import { LoginStyle } from "../Login/LoginStyle";
import admin from "../../assets/images/login.png";
import google from "../../assets/images/google.png";

const Login = () => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [validationErrors, setValidationErrors] = useState({
    email: "",
    password: "",
  });
  const [rememberMe, setRememberMe] = useState(false); // Track remember me state

  const { login } = useAuth();

  useEffect(() => {
    // Check if email is saved in localStorage
    const savedEmail = localStorage.getItem("email");
    if (savedEmail) {
      setEmail(savedEmail);
      setRememberMe(true);
    }
  }, []);

  const validateForm = () => {
    let isValid = true;
    const newValidationErrors = {
      email: "",
      password: "",
    };

    if (!email.trim()) {
      newValidationErrors.email = "Email is required";
      isValid = false;
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email)) {
      newValidationErrors.email = "Invalid email address";
      isValid = false;
    }

    if (!password.trim()) {
      newValidationErrors.password = "Password is required";
      isValid = false;
    }

    setValidationErrors(newValidationErrors);
    return isValid;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!validateForm()) {
      return;
    }

    try {
      const response = await fetch(`${backendUrl}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        // Handle login success
        login({ data });

        // Save email in localStorage if "Remember me" is checked
        if (rememberMe) {
          localStorage.setItem("email", email);
        } else {
          localStorage.removeItem("email"); // Clear if unchecked
        }

        setSuccess("Login successful! Redirecting...");
      } else {
        setError(data.message || "Invalid credentials");
      }
    } catch (error) {
      console.error("Login error:", error);
      setError("Network error. Please try again.");
    }
  };

  const handleGoogleLogin = () => {
    window.open(`${backendUrl}/api/google`, "_self");
  };

  const handleRememberMeChange = () => {
    setRememberMe(!rememberMe);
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
                type="email"
                id="email"
                placeholder="Enter your email"
                className={`${LoginStyle.input} ${
                  validationErrors.email ? "border-red-500" : ""
                }`}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (validationErrors.email) {
                    setValidationErrors({
                      ...validationErrors,
                      email: "",
                    });
                  }
                }}
              />
              {validationErrors.email && (
                <p className="text-red-500 text-sm mt-1">
                  {validationErrors.email}
                </p>
              )}
            </div>

            <div className={LoginStyle.formGroup}>
              <label htmlFor="password" className={LoginStyle.label}>
                Password
              </label>
              <input
                type="password"
                id="password"
                placeholder="Enter your password"
                className={`${LoginStyle.input} ${
                  validationErrors.password ? "border-red-500" : ""
                }`}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (validationErrors.password) {
                    setValidationErrors({
                      ...validationErrors,
                      password: "",
                    });
                  }
                }}
              />
              {validationErrors.password && (
                <p className="text-red-500 text-sm mt-1">
                  {validationErrors.password}
                </p>
              )}
            </div>

            <div className={LoginStyle.forgot}>
              <label className={LoginStyle.checkbox}>
                <input
                  type="checkbox"
                  className={LoginStyle.checkboxInput}
                  checked={rememberMe}
                  onChange={handleRememberMeChange}
                />
                <span className={LoginStyle.rememberme}>Remember me</span>
              </label>
              <Link to="/forgot-password" className={LoginStyle.forgotLink}>
                Forgot password?
              </Link>
            </div>

            <button type="submit" className={LoginStyle.submit}>
              Login
            </button>

            <button
              type="button"
              className={LoginStyle.google}
              onClick={handleGoogleLogin}
            >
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
  );
};

export default Login;
