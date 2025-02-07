import React from "react";
import { Link } from "react-router-dom";
import signup from "../../../assets/images/signup.jpg";
import google from "../../../assets/images/google.png";

const Signup = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="flex bg-white rounded-lg shadow-lg w-full max-w-4xl overflow-hidden">
        {/* Left Side - Image */}
        <div className="w-1/2 hidden md:flex items-center justify-center bg-gray-50">
          <img src={signup} alt="Signup Illustration" className="w-full h-auto object-cover" />
        </div>

        {/* Right Side - Form */}
        <div className="w-full md:w-1/2 p-7">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Create an account</h2>
          <p className="text-sm text-gray-600 mb-4">
              Already have an account? <Link to="/login" className="text-orange-500">Log in</Link>
            </p>
          <form>
            <input type="text" placeholder="Name" className="w-full p-3 border border-gray-300 rounded-lg mb-3" />
            <input type="email" placeholder="Email" className="w-full p-3 border border-gray-300 rounded-lg mb-3" />
            <input type="password" placeholder="Password" className="w-full p-3 border border-gray-300 rounded-lg mb-3" />
            <input type="password" placeholder="Re-enter Password" className="w-full p-3 border border-gray-300 rounded-lg mb-3" />
            <div className="flex items-center mb-4">
              <input type="checkbox" className="mr-2" />
              <p className="text-sm text-gray-600">I agree to the <a href="#" className="text-orange-500">Terms & Conditions</a></p>
            </div>
            <button className="w-full bg-orange-500 text-white p-3 rounded-lg">Create an account</button>
          </form>
          <div className="flex items-center my-4">
            <div className="w-full border-t border-gray-300"></div>
            <h2 className=" text-gray-400 w-[100%] text-center">Or register with</h2>
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <button className="w-full flex items-center justify-center border border-gray-300 p-3 rounded-lg">
            <img src={google} alt="Google logo" className="w-5 mr-2" />
            Log in with Google
          </button>
        </div>
      </div>
    </div>
  )
}

export default Signup