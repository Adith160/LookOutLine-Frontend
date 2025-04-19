import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PropTypes from "prop-types";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [role, setRole] = useState(null);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  const redirectUser = (role) => {
    switch (role) {
      case "admin":
        navigate("/dashboard");
        break;
      case "user":
        navigate("/cart");
        break;
      case "vendor":
        navigate("/");
        break;
      default:
        alert("Unknown role. Please contact support.");
        break;
    }
  };

  const fetchUser = async () => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem("accessToken");
      if (!token) throw new Error("No token found");

      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/auth/me`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) throw new Error("Not authenticated");

      const data = await response.json();
      setRole(data.role);
      setUser({ name: data.name, email: data.email });
      //redirectUser(data.role);
    } catch (error) {
      console.log("User not authenticated:", error.message);
      setRole(null);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  const login = ({ data }) => {
    setUser({ name: data.name, email: data.email });
    localStorage.setItem("accessToken", data.token);
    setRole(data.role);
    redirectUser(data.role); // use role for redirection
  };

  const logout = async () => {
    try {
      localStorage.removeItem("accessToken");
      setRole(null);
      setUser(null);
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        role,
        user,
        login,
        logout,
        isLoggedIn: !!role && !!user,
        isLoading,
      }}
    >
      {isLoading ? <div>Loading...</div> : children}
    </AuthContext.Provider>
  );
};

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export const useAuth = () => useContext(AuthContext);
