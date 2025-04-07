import React from "react";
import { Link } from "react-router-dom";
import signup from "../../assets/images/signup.png";
import google from "../../assets/images/google.png";
import { SignupStyles } from "../Signup/SignupStyles";

function Signup() {
  return (
    <div className={SignupStyles.main}>
      <div className={SignupStyles.container}>
        <div className={SignupStyles.leftmain}>
          <img
            src={signup}
            alt="Workspace"
            className={SignupStyles.leftimg}
          />
        </div>

        <div className={SignupStyles.rightmain}>
          <h2 className={SignupStyles.createacc}>Create an account</h2>
          <p className={SignupStyles.alreadyhaveanacc}>
            Already have an account?{" "}
            <Link to="/login" className={SignupStyles.login}>
              Log in
            </Link>
          </p>

          <form className={SignupStyles.form}>
            <div className={SignupStyles.formGroup}>
              <input
                type="text"
                placeholder="Full Name"
                className={SignupStyles.input}
              />
            </div>

            <div className={SignupStyles.formGroup}>
              <input
                type="email"
                placeholder="Email"
                className={SignupStyles.input}
              />
            </div>

            <div className={SignupStyles.formGroup}>
              <input
                type="password"
                placeholder="Password"
                className={SignupStyles.input}
              />
            </div>

            <div className={SignupStyles.formGroup}>
              <input
                type="password"
                placeholder="Re-enter Password"
                className={SignupStyles.input}
              />
            </div>

            <div className="mb-4">
              <div className={SignupStyles.checkbox}>
                <input
                  type="checkbox"
                  id="terms"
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

            <button type="submit" className={SignupStyles.submit}>
              Create account
            </button>

            <div className={SignupStyles.divider}>
              <div className={SignupStyles.dividerLine}></div>
              <span className={SignupStyles.dividerText}>Or register with</span>
              <div className={SignupStyles.dividerLine}></div>
            </div>

            <button type="button" className={SignupStyles.google}>
              <img src={google} alt="Google logo" className="w-5 mr-2" />
              Log in with Google
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;
