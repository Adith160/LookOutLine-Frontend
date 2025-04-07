import React, { useState, useEffect, useRef } from 'react';
import { FiMoreVertical } from 'react-icons/fi';

const AddressManager = () => {
  const [addresses, setAddresses] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [openMenu, setOpenMenu] = useState(null);

  const [loadingLocation, setLoadingLocation] = useState(false);
  const [locationError, setLocationError] = useState(null);

  const [form, setForm] = useState({
    name: '',
    phone: '',
    pincode: '',
    locality: '',
    address: '',
    city: '',
    state: '',
    landmark: '',
    type: 'Home',
  });

  const menuRef = useRef();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpenMenu(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const resetForm = () => {
    setForm({
      name: '',
      phone: '',
      pincode: '',
      locality: '',
      address: '',
      city: '',
      state: '',
      landmark: '',
      type: 'Home',
    });
    setIsEditing(false);
    setEditIndex(null);
    setShowForm(false);
    setLocationError(null);
  };

  const handleChange = async (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    if (name === 'pincode' && value.length === 6) {
      setLoadingLocation(true);
      setLocationError(null);
      try {
        const res = await fetch(`https://api.postalpincode.in/pincode/${value}`);
        const data = await res.json();
        if (data[0].Status === "Success") {
          const postOffice = data[0].PostOffice[0];
          setForm((prev) => ({
            ...prev,
            city: postOffice.District,
            state: postOffice.State,
          }));
        } else {
          setLocationError("Invalid pincode. Could not fetch location.");
        }
      } catch (err) {
        console.error("Error fetching location:", err);
        setLocationError("Something went wrong while fetching location.");
      } finally {
        setLoadingLocation(false);
      }
    }
  };

  const handleSubmit = () => {
    if (!form.name || !form.phone || !form.pincode || !form.address) {
      alert("Please fill all required fields.");
      return;
    }

    if (isEditing) {
      const updated = [...addresses];
      updated[editIndex] = form;
      setAddresses(updated);
    } else {
      setAddresses([...addresses, form]);
    }

    resetForm();
  };

  const handleEdit = (index) => {
    setForm(addresses[index]);
    setIsEditing(true);
    setEditIndex(index);
    setShowForm(true);
  };

  const handleDelete = (index) => {
    const updated = addresses.filter((_, i) => i !== index);
    setAddresses(updated);
  };

  return (
    <div className="bg-white p-6 rounded shadow-md">
      <h2 className="text-2xl font-semibold mb-4">Manage Addresses</h2>

      {!showForm && (
        <button
          onClick={() => setShowForm(true)}
          className="border border-gray-400 text-black px-6 py-2 rounded hover:bg-gray-100 mb-6 flex items-center gap-2"
        >
          <span className="text-xl">+</span> ADD A NEW ADDRESS
        </button>
      )}

      {showForm && (
        <div className="bg-gray-50 p-4 rounded-xl shadow mb-6">
          <div className="flex flex-col md:flex-row gap-4 mb-2">
            <input name="name" value={form.name} onChange={handleChange} placeholder="Name" className="border rounded-md p-2 w-full" />
            <input name="phone" value={form.phone} onChange={handleChange} placeholder="10-digit mobile number" className="border rounded-md p-2 w-full" />
          </div>
          <div className="flex flex-col md:flex-row gap-4 mb-2">
            <input name="pincode" value={form.pincode} onChange={handleChange} placeholder="Pincode" className="border rounded-md p-2 w-full" />
            <input name="locality" value={form.locality} onChange={handleChange} placeholder="Locality" className="border rounded-md p-2 w-full" />
          </div>
          <textarea name="address" value={form.address} onChange={handleChange} placeholder="Address (Area and Street)" className="border rounded-md p-2 w-full mb-2" />
          <div className="flex flex-col md:flex-row gap-4 mb-2">
            <input name="city" value={form.city} onChange={handleChange} placeholder="City/District/Town" className="border rounded-md p-2 w-full" />
            <select
              name="state"
              value={form.state}
              onChange={handleChange}
              className="border rounded-md p-2 w-full bg-white"
            >
              <option value="">Select State</option>
              <option>Andhra Pradesh</option>
              <option>Arunachal Pradesh</option>
              <option>Assam</option>
              <option>Bihar</option>
              <option>Chhattisgarh</option>
              <option>Goa</option>
              <option>Gujarat</option>
              <option>Haryana</option>
              <option>Himachal Pradesh</option>
              <option>Jharkhand</option>
              <option>Karnataka</option>
              <option>Kerala</option>
              <option>Madhya Pradesh</option>
              <option>Maharashtra</option>
              <option>Manipur</option>
              <option>Meghalaya</option>
              <option>Mizoram</option>
              <option>Nagaland</option>
              <option>Odisha</option>
              <option>Punjab</option>
              <option>Rajasthan</option>
              <option>Sikkim</option>
              <option>Tamil Nadu</option>
              <option>Telangana</option>
              <option>Tripura</option>
              <option>Uttar Pradesh</option>
              <option>Uttarakhand</option>
              <option>West Bengal</option>
            </select>
          </div>
          <div className="text-sm text-gray-600 mb-2">
            {loadingLocation && <p>Fetching city and state...</p>}
            {locationError && <p className="text-red-500">{locationError}</p>}
          </div>
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <input name="landmark" value={form.landmark} onChange={handleChange} placeholder="Landmark (Optional)" className="border rounded-md p-2 w-full" />
          </div>
          <div className="mb-4">
            <label className="mr-4">
              <input type="radio" name="type" value="Home" checked={form.type === 'Home'} onChange={handleChange} className="mr-1" />
              Home
            </label>
            <label>
              <input type="radio" name="type" value="Work" checked={form.type === 'Work'} onChange={handleChange} className="mr-1" />
              Work
            </label>
          </div>
          <div className="flex gap-4">
            <button onClick={handleSubmit} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
              {isEditing ? 'Update' : 'Save'}
            </button>
            <button onClick={resetForm} className="text-blue-600 hover:underline">Cancel</button>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {addresses.map((addr, i) => (
          <div key={i} className="border p-4 rounded-lg flex justify-between items-start">
            <div>
              <p className="font-bold">{addr.name} <span className="text-sm font-normal">({addr.phone})</span></p>
              <p className="text-gray-700">
                {addr.address}, {addr.locality}, {addr.city}, {addr.state} - <strong>{addr.pincode}</strong>
              </p>
            </div>
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setOpenMenu(openMenu === i ? null : i)}
                className="p-1 hover:bg-gray-200 rounded"
              >
                <FiMoreVertical size={20} />
              </button>
              {openMenu === i && (
                <div className="absolute right-0 mt-2 w-28 bg-white border rounded shadow z-10">
                  <button
                    onClick={() => {
                      handleEdit(i);
                      setOpenMenu(null);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => {
                      handleDelete(i);
                      setOpenMenu(null);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600"
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AddressManager;
