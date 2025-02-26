import React from "react";
import logo from '../../assets/images/logo.png';
import { Link } from "react-router-dom";

export default function Sidebar({ setActiveTab ,activeTab }) {
    const tabs = ['dashboard', 'products', 'orders', 'customers', 'Vendor', 'reports', 'settings'];
  
    return (
      <aside className="w-64 bg-white shadow-md p-4">
      <div className="flex items-center justify-center mb-6">
      <Link to="/" className="w-full lg:w-auto">
      <div>
      <img src={logo} alt="Look out Line Logo" className="w-52"/>
      </div>
      </Link>
      </div>
      <nav className="p-4">
          <ul>
            <li className="flex items-center p-2 mb-2 w-full rounded-lg cursor-pointer capitalize transition 
                duration-300 text-left">
                 <Link to="/">View Live Site </Link></li>
            <hr className="mb-2 text-gray-300"/>
            {tabs.map(tab => (
              <li
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex items-center p-2 mb-2 w-full rounded-lg cursor-pointer capitalize transition 
                duration-300 text-left ${
                activeTab === tab ? "bg-blue-500 text-white" : "hover:bg-gray-200"
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </li>
            ))}
          </ul>
        </nav>
    </aside>
    );
  }
  
