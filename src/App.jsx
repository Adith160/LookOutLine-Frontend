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

  if (isLoading) return <div class="releative flex justify-center h-[100vh] flex-col text-center">
  <div role="status">
      <svg aria-hidden="true" class="inline w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"/>
          <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill"/>
      </svg>
      <span class="sr-only">Loading...</span>
  </div>
</div>;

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