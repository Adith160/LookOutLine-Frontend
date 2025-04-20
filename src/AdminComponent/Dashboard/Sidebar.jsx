import { useState } from "react";
import logo from "../../assets/images/logo.png";
import { Link } from "react-router-dom";
import {
  Search,
  PanelsTopLeft,
  LayoutGrid,
  Users,
  ExternalLink,
  Settings,
  ShoppingBag,
  Users as UsersIcon,
  ClipboardList,
  BarChart,
} from "lucide-react";

const tabIcons = {
  dashboard: LayoutGrid,
  products: ShoppingBag,
  orders: ClipboardList,
  customers: UsersIcon,
  vendor: Users,
  reports: BarChart,
  settings: Settings,
};

export default function Sidebar({ setActiveTab, activeTab }) {
  const tabs = [
    "dashboard",
    "products",
    "orders",
    "customers",
    "vendor",
    "reports",
    "settings",
  ];
  const [searchTerm, setSearchTerm] = useState("");

  const filteredTabs = tabs.filter((tab) =>
    tab.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <aside className="w-72 h-[100vh] bg-white shadow-md p-4">
      <div className="flex items-center justify-center mb-6">
        <Link to="/" className="w-full lg:w-auto">
          <div>
            <img src={logo} alt="Look out Line Logo" className="w-52" />
          </div>
        </Link>
      </div>
      <div className="relative mb-4">
        <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
        <input
          type="text"
          placeholder="Search"
          className="w-full pl-10 pr-3 py-2 rounded-lg bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <nav className="p-4">
        <ul>
          <li
            className="flex items-center p-2 mb-2 w-full rounded-lg cursor-pointer capitalize transition 
                duration-300 text-left gap-4"
          >
            <PanelsTopLeft size={18} /> View Live Site
            <Link to="/" target="_blank">
              {" "}
              <ExternalLink size={18} />
            </Link>
          </li>
          <hr className="mb-2 text-gray-300" />
          {filteredTabs.map((tab) => {
            const Icon = tabIcons[tab];
            return (
              <li
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex items-center p-2 mb-2 w-full rounded-lg cursor-pointer capitalize transition 
                duration-300 text-left ${
                  activeTab === tab
                    ? "bg-blue-500 text-white"
                    : "hover:bg-gray-200"
                }`}
              >
                {Icon && <Icon size={18} className="mr-2" />}
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}