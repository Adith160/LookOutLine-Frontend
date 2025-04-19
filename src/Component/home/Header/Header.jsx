import React from "react";
import logo from "../../../assets/images/logo.png";
import { Link, useNavigate } from "react-router-dom";
import { menuItems } from "../../../MockData/data";
import {
  ShoppingCart,
  PhoneCall,
  Menu,
  X,
  User,
  CircleUserRound,
  Package,
  Gift,
  Power,
} from "lucide-react";
import { useCart } from "../../Cart/cartcontext";
import { useAuth } from "../../Login/AuthContext";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [isProfileOpen, setIsProfileOpen] = React.useState(false);
  const { cartItems } = useCart();
  const { role, logout, user } = useAuth();
  const navigate = useNavigate();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleProfile = () => setIsProfileOpen(!isProfileOpen);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="w-full sticky top-0 z-50 ">
      <nav className="h-full px-1 mx-auto relative max-w-container">
        <div className="h-full bg-white flex items-center mx-auto max-w-7xl sm:px-4 lg:px-10 rounded-[1vw] shadow-[0_2px_10px_rgba(0,0,0,0.25)]">
          {/* Logo */}
          <Link to="/" className="w-full lg:w-auto">
            <img src={logo} alt="Logo" className="w-32" />
          </Link>

          {/* Main Menu */}
          <div className="hidden grow lg:flex">
            <ul className="inline-flex space-x-6 mx-auto">
              {menuItems.map((item) => (
                <li key={item.id}>
                  <Link
                    to={item.link}
                    className="text-sm font-semibold capitalize text-gray-800 transition-all ease-in-out duration-400 hover:text-yellow"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right-side Actions */}
          <div className="flex pr-4 space-x-4 items-center">
            {/* Contact (common for everyone) */}
            <div className="hidden lg:block">
              <Link to="/" className="flex items-center">
                <PhoneCall className="w-8 h-8 py-2 mr-2 bg-blue-800 rounded-full text-white" />
                <span className="text-sm font-semibold">+91 8088001088</span>
              </Link>
            </div>

            {/* Cart (ALWAYS visible) */}
            <Link to="/cart" className="relative">
              <ShoppingCart className="w-8 h-9 py-2" />
              <span className="w-5 h-5 bg-blue-800 rounded-full text-white absolute top-0 ml-4 flex items-center justify-center text-xs">
                {cartItems.length}
              </span>
            </Link>

            {/* Role-specific elements */}
            {user ? (
              <>
                {role === "user" && (
                  <div className="relative">
                    {/* Profile Button */}
                    <button
                      onClick={toggleProfile}
                      className="flex items-center px-2 py-2 text-sm"
                    >
                      <CircleUserRound className="w-7 h-7 mr-2" />
                    </button>

                    {/* Profile Dropdown */}
                    {isProfileOpen && (
                      <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-50 py-1 border border-gray-200">
                        {/* Profile */}
                        <Link
                          to="/profile"
                          className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          onClick={() => setIsProfileOpen(false)}
                        >
                          <User className="w-4 h-4 mr-2 text-gray-500" />
                          Profile
                        </Link>

                        {/* My Orders */}
                        <Link
                          to="/my-orders"
                          className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          onClick={() => setIsProfileOpen(false)}
                        >
                          <Package className="w-4 h-4 mr-2 text-gray-500" />
                          My Orders
                        </Link>

                        {/* Gift Cards */}
                        <Link
                          to="/gift-cards"
                          className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          onClick={() => setIsProfileOpen(false)}
                        >
                          <Gift className="w-4 h-4 mr-2 text-gray-500" />
                          Gift Cards
                        </Link>

                        {/* Divider */}
                        <div className="border-t border-gray-200 my-1"></div>

                        {/* Logout */}
                        <button
                          onClick={() => {
                            handleLogout();
                            setIsProfileOpen(false);
                          }}
                          className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                        >
                          <Power className="w-4 h-4 mr-2 text-gray-500" />
                          Logout
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {(role === "admin" || role === "vendor") && (
                  <div className="flex gap-4 items-center">
                    <button
                      onClick={handleLogout}
                      className="px-3 py-2 text-sm font-semibold text-white rounded-md bg-blue-800 hover:bg-blue-600"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </>
            ) : (
              // No token - show Login button
              <Link to="/login">
                <button className="px-3 py-2 text-sm font-semibold text-white rounded-md bg-blue-800 hover:bg-blue-600">
                  Login
                </button>
              </Link>
            )}
          </div>

          {/* Mobile Hamburger */}
          <div className="lg:hidden mr-4">
            <Menu onClick={toggleMenu} className="w-6 h-6 cursor-pointer" />
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="absolute inset-x-0 top-16 z-50 p-2 transition origin-top-right transform lg:hidden">
              <div className="bg-white rounded-lg shadow-lg divide-y-2">
                <div className="px-5 pt-5 pb-6">
                  <div className="flex justify-end">
                    <button onClick={toggleMenu}>
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                  <div className="mt-6">
                    <nav className="grid gap-y-4">
                      {menuItems.map((item) => (
                        <Link
                          key={item.id}
                          to={item.link}
                          className="text-sm font-semibold capitalize"
                        >
                          {item.title}
                        </Link>
                      ))}
                    </nav>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
