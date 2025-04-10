import { createContext, useContext, useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";
import PropTypes from "prop-types";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [role, setRole] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
      const decoded = jwtDecode(token);
      setRole(decoded.role);
    } else {
      localStorage.removeItem("token");
      setRole(null);
    }
  }, [token]);

  const login = (jwtToken) => {
    setToken(jwtToken);
    localStorage.setItem("token", jwtToken);

    try {
      const decoded = jwtDecode(jwtToken);
      setRole(decoded.role);
      console.log("Decoded JWT:", decoded);

      if (decoded.role === "user") {
        navigate("/cart");
      } else if (decoded.role === "admin") {
        navigate("/dashboard");
      } else if (decoded.role === "vendor") {
        navigate("/");
      } else {
        alert("Unknown role. Please contact support.");
      }
    } catch (error) {
      console.error("Invalid token:", error);
      logout();
      navigate("/login");
    }
  };

  const logout = () => {
    setToken(null);
    setRole(null);
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <AuthContext.Provider
      value={{ token, role, login, logout, isLoggedIn: !!token }}
    >
      {children}
    </AuthContext.Provider>
  );
};

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export const useAuth = () => useContext(AuthContext);
