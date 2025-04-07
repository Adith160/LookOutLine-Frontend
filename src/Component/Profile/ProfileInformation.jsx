import React, { useState } from "react";
import { toast } from "react-toastify";
import { User, MapPin, Star, ShoppingBag, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Address from "./profileaddress";
import Reviews from "./profilereviews";

export default function AccountSettings() {
  const [activeTab, setActiveTab] = useState("profile");
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-80 h-fit bg-white shadow-md ml-9 mt-10 rounded-md">
        <div className="flex items-center justify-center h-20 border-b">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto rounded-full bg-blue-400 flex items-center justify-center text-white font-bold text-xl">
              <User />
            </div>
          </div>
        </div>

        {/* Sidebar Navigation */}
         {/* My Orders with navigation */}
         <button
            onClick={() => navigate("/my-orders")}
            className="w-full flex items-center justify-between px-6 py-3 hover:bg-gray-100 text-left"
          >
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5" />
              My Orders
            </div>
            <ChevronRight className="w-4 h-4 text-gray-500" />
          </button>
        <nav className="mt-5">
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
          <SidebarButton
            label="My Reviews and Ratings"
            icon={<Star className="w-5 h-5" />}
            active={activeTab === "reviews"}
            onClick={() => setActiveTab("reviews")}
          />
         
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-10">
        {activeTab === "profile" && <ProfileInformation />}
        {activeTab === "address" && <Address />}
        {activeTab === "reviews" && <Reviews />}
      </div>
    </div>
  );
}

// Sidebar Button Component
function SidebarButton({ label, icon, active, onClick }) {
  return (
    <button
      className={`w-full flex items-center gap-2 text-left px-6 py-3 hover:bg-gray-100 ${
        active ? "bg-gray-100 font-semibold" : ""
      }`}
      onClick={onClick}
    >
      {icon}
      {label}
    </button>
  );
}

// Profile Information Component
function ProfileInformation() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [gender, setGender] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("+918971415627");
  const [editMobile, setEditMobile] = useState(false);

  const handleSaveProfile = () => {
    toast.success("Profile Information Saved");
  };

  const handleSaveEmail = () => {
    toast.success("Email Saved");
  };

  const handleMobileEdit = () => {
    if (editMobile) {
      toast.success("Mobile Number Saved");
    }
    setEditMobile(!editMobile);
  };

  return (
    <div className="bg-white p-6 rounded shadow-md">
      <h2 className="text-2xl font-semibold mb-4">Personal Information</h2>
      <div className="flex space-x-4 mb-4">
        <input
          type="text"
          placeholder="First Name"
          className="border rounded p-2 w-1/2"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Last Name"
          className="border rounded p-2 w-1/2"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
        />
      </div>
      <div className="mb-4">
        <span className="mr-4">Your Gender</span>
        <label className="mr-4">
          <input
            type="radio"
            name="gender"
            checked={gender === "Male"}
            onChange={() => setGender("Male")}
            className="mr-1"
          />
          Male
        </label>
        <label>
          <input
            type="radio"
            name="gender"
            checked={gender === "Female"}
            onChange={() => setGender("Female")}
            className="mr-1"
          />
          Female
        </label>
      </div>
      <button
        onClick={handleSaveProfile}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Save
      </button>

      <h2 className="text-2xl font-semibold my-6">Email Address</h2>
      <div className="flex space-x-4 mb-4">
        <input
          type="email"
          placeholder="Email Address"
          className="border rounded p-2 w-2/3"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button
          onClick={handleSaveEmail}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Save
        </button>
      </div>

      <h2 className="text-2xl font-semibold my-6">Mobile Number</h2>
      <div className="flex space-x-4 mb-4">
        <input
          type="tel"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          readOnly={!editMobile}
          className={`border rounded p-2 w-2/3 ${!editMobile ? "bg-gray-100" : ""}`}
        />
        <button onClick={handleMobileEdit} className="text-blue-600">
          {editMobile ? "Save" : "Edit"}
        </button>
      </div>
    </div>
  );
}
