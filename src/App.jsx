import "./App.css";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import Header from "./Component/home/Header/Header";
import Home from "./Pages/Home/Home";
import Productpage from "./Pages/ProductPage/Productpage";
import Productdetails from "./Component/home/Products/Productdetails";
import Footer from "./Component/home/Footer/Footer";
import Service from "./Component/Service/Service.tsx";
import About from "./Component/About/About";
import Cancel from "./Component/Cancellation/Cancel";
import Login from "./Component/Login/Login";
import Signup from "./Component/Signup/Signup";
import Admincomponet from "./AdminComponent/Admincomponet";
import { AuthProvider, useAuth } from "./Component/Login/AuthContext";
import { CartProvider } from "./Component/Cart/cartcontext";
import Cart from "./Component/Cart/Cart";
import Checkout from "./Component/Checkout/Checkout";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Profile from "./Component/Profile/ProfileInformation.jsx";
import AccountSettings from "./Pages/Account/AccountSettings.jsx";
import ReactGA from "react-ga4";
import { useEffect } from "react";
import ForgotPassword from "./Component/Login/forgotpassword.jsx";
import ChatWidget from "./Component/Chatbot/Chatbot.jsx";

// Initialize GA once
ReactGA.initialize("G-Q88EPNSGEF");

const PrivateRoute = ({ children, allowedRoles }) => {
  const { isLoggedIn, role, isLoading } = useAuth();

  if (isLoading) return <div>Loading...</div>;

  if (!isLoggedIn) return <Navigate to="/login" />;

  // Role check if needed
  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/" />;
  }

  return children;
};

const Layout = ({ children }) => {
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith("/dashboard");

  // Track page views
  useEffect(() => {
    ReactGA.send({ hitType: "pageview", page: location.pathname });
  }, [location]);

  return (
    <div>
      {!isAdminPage && <Header />}
      <main>{children}</main>
      {!isAdminPage && <Footer />}
    </div>
  );
};

function App() {
  return (
    <div>
      <AuthProvider>
        <CartProvider>
          <Layout>
            <ToastContainer />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/product" element={<Productpage />} />
              <Route path="/product/:id" element={<Productdetails />} />
              <Route path="/service" element={<Service />} />
              <Route path="/about" element={<About />} />
              <Route path="/cancel" element={<Cancel />} />
              <Route path="/login" element={<Login />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/account" element={<AccountSettings />} />
              <Route
                path="/dashboard"
                element={
                  <PrivateRoute allowedRoles={["admin"]}>
                    <Admincomponet />
                  </PrivateRoute>
                }
              />
            </Routes>
          </Layout>
        </CartProvider>
      </AuthProvider>
      <ChatWidget />
    </div>
  );
}

export default App;
