import React, { useState } from "react";
import { User, MapPin, ClipboardList, Star } from "lucide-react";
import ProfileInformation from "../../Component/Profile/ProfileInformation";
import Address from "../../Component/Profile/profileaddress";
import Reviews from "../../Component/Profile/profilereviews";

export default function AccountSettings() {
  const [activeTab, setActiveTab] = useState("profile");

  const renderTabContent = () => {
    switch (activeTab) {
      case "orders":
        return <Orders />;
      case "profile":
        return <ProfileInformation />;
      case "address":
        return <Address />;
      case "reviews":
        return <Reviews />;
      default:
        return <ProfileInformation />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-md ml-9 mt-10 rounded-md h-[90vh]">
        <div className="flex items-center justify-center h-24 border-b">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto rounded-full bg-blue-400 flex items-center justify-center text-white font-bold text-xl">
              <User />
            </div>
            <p className="mt-2 font-semibold">Hello</p>
          </div>
        </div>
        <nav className="mt-5">
          <Section title="MY ORDERS">
            <SidebarButton
              label="My Orders"
              icon={<ClipboardList className="w-5 h-5" />}
              active={activeTab === "orders"}
              onClick={() => setActiveTab("orders")}
            />
          </Section>
          <Section title="ACCOUNT SETTINGS">
            <SidebarButton
              label="Profile Information"
              icon={<User className="w-5 h-5" />}
              active={activeTab === "profile"}
              onClick={() => setActiveTab("profile")}
            />
            <SidebarButton
              label="Manage Addresses"
              icon={<MapPin className="w-5 h-5" />}
              active={activeTab === "address"}
              onClick={() => setActiveTab("address")}
            />
          </Section>
          <Section title="MY STUFF">
            <SidebarButton
              label="All Reviews"
              icon={<Star className="w-5 h-5" />}
              active={activeTab === "reviews"}
              onClick={() => setActiveTab("reviews")}
            />
          </Section>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-10">{renderTabContent()}</div>
    </div>
  );
}

const SidebarButton = ({ label, icon, active, onClick }) => (
  <button
    className={`w-full flex items-center gap-2 px-6 py-3 hover:bg-gray-100 text-left ${
      active ? "bg-gray-100 font-semibold" : ""
    }`}
    onClick={onClick}
  >
    {icon}
    {label}
  </button>
);

const Section = ({ title, children }) => (
  <div className="mb-4">
    <h4 className="px-6 pt-3 pb-1 text-gray-500 text-xs font-medium">{title}</h4>
    {children}
  </div>
);
