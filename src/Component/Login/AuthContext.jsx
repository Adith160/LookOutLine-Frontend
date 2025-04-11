import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PropTypes from "prop-types";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // const [role, setRole] = useState(null);
  // const [user, setUser] = useState(null); // to store name, email, etc.
  // const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  // const fetchUser = async () => {
  //   try {
  //     const response = await fetch(
  //       `${import.meta.env.VITE_BACKEND_URL}/api/auth/me`,
  //       {
  //         credentials: "include", // Required to send HTTP-only cookie
  //       }
  //     );

  //     if (!response.ok) throw new Error("Not authenticated");

  //     const data = await response.json();
  //     console.log(data);
  //     setRole(data.role);
  //     setUser({ name: data.name, email: data.email });
  //     setIsLoading(false);

  //     // Redirect based on role (optional on initial load)
  //     if (data.role === "admin") {
  //       navigate("/dashboard");
  //     } else if (data.role === "user") {
  //       navigate("/cart");
  //     } else if (data.role === "vendor") {
  //       navigate("/");
  //     } else {
  //       alert("Unknown role. Please contact support.");
  //     }
  //   } catch (error) {
  //     console.log("User not authenticated:", error.message);
  //     setRole(null);
  //     setUser(null);
  //     setIsLoading(false);
  //   }
  // };

  useEffect(() => {
    navigate("/dashboard");
    // fetchUser();
  }, []);

  // const login = () => {
  //   // Call this after successful login to re-fetch user info
  //   fetchUser();
  // };

  // const logout = async () => {
  //   try {
  //     await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/auth/logout`, {
  //       method: "POST",
  //       credentials: "include",
  //     });

  //     setRole(null);
  //     setUser(null);
  //     navigate("/login");
  //   } catch (error) {
  //     console.error("Logout failed:", error);
  //   }
  // };

  return (
    <AuthContext.Provider
      value={{
        // role,
        // user,
        // login,
        // logout,
        isLoggedIn: true, // Always true for now
        isLoading: false, // No loading
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export const useAuth = () => useContext(AuthContext);
