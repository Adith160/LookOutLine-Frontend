import React from "react";
import { useState } from 'react'
import { ShoppingCart, Search, PhoneCall, Menu } from "lucide-react";
import './Navbar.css';
import logo from '../../assets/images/logo.png';
import { NavbarMenu } from '../../MockData/data';
import clsx from 'clsx';
import { Link } from "react-router-dom";


const Navbar = () => {
  const [isSideMenuOpen, setMenu] = useState(false);


  return (
    <>
    <nav className="navbar lg:w-[100%] ">
      {/* Left Logo */}
      <div className="logo">
        <img src={logo} alt="Look out Line Logo" className="logo-img" />
        <span className="logo-text"></span>
      </div>
      {/* Center Menu */}
      <ul className='nav-links' >
             {NavbarMenu.map((item) =>  {
                return(
                  <li key={item.id} className="nav-item">
                    <Link className="" to={item.link}>
                     {item.title}
                    </Link>
                  </li>
                )
              })
             }
    </ul>
      {/* Right Section */}
      <div className="nav-right">
        {/* Contact */}
        <div className="contact">
          <div className="phone-icon">
            <PhoneCall size={16} color="white" />
          </div>
          <span>+91 8088001088</span>
        </div>

        {/* Search */}
        <Search className="icon" size={18} />

        {/* Cart */}
        <div className="cart">
          <ShoppingCart className="icon" size={18} />
          <span className="cart-badge">0</span>
        </div>

        {/* Get A Quote Button */}
        <button className="login-btn">          
          <Link  to='/login'>Login</Link>
        </button>
        <div className='flex lg:hidden'>
        <Menu onClick={() => setMenu(true)}
              className="text-3xl cursor-pointer lg:hidden"/>
        </div>
      </div>
    </nav>
    {/* mobile open & Close */}
    <div className={clsx(
            " fixed h-full w-screen lg:hidden bg-black/50  backdrop-blur-sm top-0 right-0  -translate-x-full  transition-all ",
            isSideMenuOpen && "translate-x-0"
          )}>
      <div className="text-black bg-white flex-col absolute left-0 top-0 h-screen p-8 gap-8 z-50 w-56 flex">
      <Menu onClick={() => setMenu(false)}
        className="mt-0 mb-8 text-3xl cursor-pointer"/>
        <ul className='text-base grid items-center gap-4 text-black capitalize' >
             {NavbarMenu.map((item) =>  {
                return(
                  <li key={item.id} className="nav-item">
                    <Link className="inline-block py-1 px-3" to={item.link}>
                     {item.title}
                    </Link>
                  </li>
                )
              })
             }
    </ul>
      </div>
    </div>
    </>
  );
};

export default Navbar;
