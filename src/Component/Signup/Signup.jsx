import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import signup from "../../assets/images/signup.png";
import google from "../../assets/images/google.png";
import { SignupStyles } from "../Signup/SignupStyles";
import { useAuth } from "../Login/AuthContext"; // <- import AuthContext

const backendUrl = import.meta.env.VITE_BACKEND_URL;

function Signup() {
  const navigate = useNavigate();
  const { login } = useAuth(); // <- get login function from context
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "user",
    termsAccepted: false,
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGoogleLogin = () => {
    window.open(`${backendUrl}/api/google`, "_self");
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const { name, email, password, confirmPassword, role, termsAccepted } =
      formData;

    if (!name || !email || !password || !confirmPassword) {
      return setError("Please fill in all fields.");
    }

    if (password !== confirmPassword) {
      return setError("Passwords do not match.");
    }

    if (!termsAccepted) {
      return setError("You must accept the Terms & Conditions.");
    }

    try {
      setLoading(true);

      const response = await fetch(`${backendUrl}/api/auth/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password, role }),
      });

      const data = await response.json();
      setLoading(false);

      if (!response.ok) {
        return setError(data.message || "Signup failed.");
      }

      // Save token and call login from context
      localStorage.setItem("accessToken", data.token);
      login(); // <- call login to fetch user data

      navigate("/"); // or navigate to role-based dashboard if handled inside login()
    } catch (err) {
      setLoading(false);
      setError("Something went wrong. Please try again.");
      console.error("Signup error:", err);
    }
  };

  return (
    <div className={SignupStyles.main}>
      <div className={SignupStyles.container}>
        <div className={SignupStyles.leftmain}>
          <img src={signup} alt="Workspace" className={SignupStyles.leftimg} />
        </div>

        <div className={SignupStyles.rightmain}>
          <h2 className={SignupStyles.createacc}>Create an account</h2>
          <p className={SignupStyles.alreadyhaveanacc}>
            Already have an account?{" "}
            <Link to="/login" className={SignupStyles.login}>
              Log in
            </Link>
          </p>

          <form className={SignupStyles.form} onSubmit={handleSubmit}>
            <div className={SignupStyles.formGroup}>
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                className={SignupStyles.input}
              />
            </div>

            <div className={SignupStyles.formGroup}>
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className={SignupStyles.input}
              />
            </div>

            <div className={SignupStyles.formGroup}>
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className={SignupStyles.input}
              />
            </div>

            <div className={SignupStyles.formGroup}>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Re-enter Password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className={SignupStyles.input}
              />
            </div>

            <div className="mb-4">
              <div className={SignupStyles.checkbox}>
                <input
                  type="checkbox"
                  name="termsAccepted"
                  id="terms"
                  checked={formData.termsAccepted}
                  onChange={handleChange}
                  className={SignupStyles.checkbox1}
                />
                <label htmlFor="terms" className={SignupStyles.iagree}>
                  I agree to the{" "}
                  <a href="#" className={SignupStyles.terms}>
                    Terms & Conditions
                  </a>
                </label>
              </div>
            </div>

            {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

            <button
              type="submit"
              className={SignupStyles.submit}
              disabled={loading}
            >
              {loading ? "Creating..." : "Create account"}
            </button>

            <div className={SignupStyles.divider}>
              <div className={SignupStyles.dividerLine}></div>
              <span className={SignupStyles.dividerText}>Or register with</span>
              <div className={SignupStyles.dividerLine}></div>
            </div>

            <button
              type="button"
              onClick={handleGoogleLogin}
              className={SignupStyles.google}
            >
              <img src={google} alt="Google logo" className="w-5 mr-2" />
              Sign up with Google
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Signup;
