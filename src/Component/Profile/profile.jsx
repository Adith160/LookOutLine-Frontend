import React, { useState } from "react";
import { toast } from "react-toastify";
import { User, MapPin } from "lucide-react";

export default function AccountSettings() {
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <div className="flex min-h-screen bg-gray-100  ">
      {/* Sidebar */}
      <div className="w-60 h-[50vh] bg-white shadow-md ml-9 mt-10 rounded-md">
        <div className="flex items-center justify-center h-20 border-b">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto rounded-full bg-blue-400 flex items-center justify-center text-white font-bold text-xl">
              <User/>
            </div>
          </div>
        </div>
        <nav className="mt-5">
        <button
  className={`w-full flex items-center gap-2 text-left px-6 py-3 hover:bg-gray-100 ${
    activeTab === "profile" && "bg-gray-100 font-semibold"
  }`}
  onClick={() => setActiveTab("profile")}
>
  <User className="w-5 h-5" />
  Profile Information
</button>

<button
  className={`w-full flex items-center gap-2 text-left px-6 py-3 hover:bg-gray-100 ${
    activeTab === "addresses" && "bg-gray-100 font-semibold"
  }`}
  onClick={() => setActiveTab("addresses")}
>
  <MapPin className="w-5 h-5" />
  Manage Addresses
</button>

        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-10">
        {activeTab === "profile" && <ProfileInformation />}
        {activeTab === "addresses" && <ManageAddresses />}
      </div>
    </div>
  );
}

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
          /> Male
        </label>
        <label>
          <input
            type="radio"
            name="gender"
            checked={gender === "Female"}
            onChange={() => setGender("Female")}
            className="mr-1"
          /> Female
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
        <button
          onClick={handleMobileEdit}
          className="text-blue-600"
        >
          {editMobile ? "Save" : "Edit"}
        </button>
      </div>
    </div>
  );
}

function ManageAddresses() {
  const [addresses, setAddresses] = useState([]);

  const [newAddress, setNewAddress] = useState({
    label: "",
    name: "",
    address: "",
    phone: "",
  });

  const handleDelete = (id) => {
    setAddresses(addresses.filter((addr) => addr.id !== id));
  };

  const handleEdit = (id) => {
    const editAddr = addresses.find((addr) => addr.id === id);
    setNewAddress(editAddr);
  };

  const handleSave = () => {
    if (newAddress.id) {
      // Update
      setAddresses(
        addresses.map((addr) =>
          addr.id === newAddress.id ? newAddress : addr
        )
      );
    } else {
      // Add
      setAddresses([
        ...addresses,
        { ...newAddress, id: Date.now() },
      ]);
    }
    setNewAddress({ label: "", name: "", address: "", phone: "" });
    toast.success("Address Saved");
  };

  return (
    <div className="bg-white p-6 rounded shadow-md">
      <h2 className="text-2xl font-semibold mb-4">Manage Addresses</h2>

      {addresses.map((addr) => (
        <div key={addr.id} className="border p-4 rounded mb-4">
          <h3 className="font-semibold">{addr.label}</h3>
          <p>{addr.name}, {addr.address}</p>
          <p>Phone: {addr.phone}</p>
          <div className="flex space-x-2 mt-2">
            <button
              onClick={() => handleEdit(addr.id)}
              className="text-blue-600"
            >
              Edit
            </button>
            <button
              onClick={() => handleDelete(addr.id)}
              className="text-red-600"
            >
              Delete
            </button>
          </div>
        </div>
      ))}

      <div className="border p-4 rounded mb-4">
        <input
          type="text"
          placeholder="Label (e.g., Home)"
          value={newAddress.label}
          onChange={(e) => setNewAddress({ ...newAddress, label: e.target.value })}
          className="border p-2 mb-2 w-full rounded"
        />
        <input
          type="text"
          placeholder="Full Name"
          value={newAddress.name}
          onChange={(e) => setNewAddress({ ...newAddress, name: e.target.value })}
          className="border p-2 mb-2 w-full rounded"
        />
        <textarea
          placeholder="Address"
          value={newAddress.address}
          onChange={(e) => setNewAddress({ ...newAddress, address: e.target.value })}
          className="border p-2 mb-2 w-full rounded"
        ></textarea>
        <input
          type="tel"
          placeholder="Phone Number"
          value={newAddress.phone}
          onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })}
          className="border p-2 mb-2 w-full rounded"
        />
        <button
          onClick={handleSave}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          {newAddress.id ? "Update Address" : "Add New Address"}
        </button>
      </div>
    </div>
  );
}