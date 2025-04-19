import React, { useState, useEffect, useRef } from 'react';
import { Lock, MoreVertical, Plus } from 'lucide-react';

interface ShippingAddressProps {
  formData: any;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleSaveAddress: () => void;
  handleAddNewAddress: () => void;
  hasAddress: boolean;
  onProceed: () => void;
}

function ShippingAddress({
  formData,
  handleInputChange,
  handleSaveAddress,
  handleAddNewAddress,
  hasAddress,
  onProceed,
}: ShippingAddressProps) {
  const [showForm, setShowForm] = useState(!hasAddress);
  const [addresses, setAddresses] = useState<any[]>([]);
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const [loadingLocation, setLoadingLocation] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [selectedAddressIndex, setSelectedAddressIndex] = useState<number | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handlePincodeChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    handleInputChange(e);
    const value = e.target.value;

    if (value.length === 6) {
      setLoadingLocation(true);
      setLocationError(null);
      try {
        const res = await fetch(`https://api.postalpincode.in/pincode/${value}`);
        const data = await res.json();
        if (data[0].Status === "Success") {
          const postOffice = data[0].PostOffice[0];
          const cityEvent = {
            target: { name: 'city', value: postOffice.District, type: 'text' }
          } as React.ChangeEvent<HTMLInputElement>;
          const stateEvent = {
            target: { name: 'state', value: postOffice.State, type: 'text' }
          } as React.ChangeEvent<HTMLInputElement>;
          
          handleInputChange(cityEvent);
          handleInputChange(stateEvent);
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

  const handleEdit = (address: any, index: number) => {
    const editEvent = (field: string, value: string) => ({
      target: { name: field, value, type: 'text' }
    }) as React.ChangeEvent<HTMLInputElement>;

    Object.entries(address).forEach(([key, value]) => {
      handleInputChange(editEvent(key, value as string));
    });
    setShowForm(true);
    setSelectedAddressIndex(index);
  };

  const handleDelete = (index: number) => {
    const updatedAddresses = addresses.filter((_, i) => i !== index);
    setAddresses(updatedAddresses);
    if (selectedAddressIndex === index) {
      setSelectedAddressIndex(null);
    }
  };

  const onSaveAddress = () => {
    const newAddress = { ...formData };
    if (selectedAddressIndex !== null) {
      const updatedAddresses = [...addresses];
      updatedAddresses[selectedAddressIndex] = newAddress;
      setAddresses(updatedAddresses);
      setSelectedAddressIndex(null);
    } else {
      setAddresses([...addresses, newAddress]);
    }
    handleSaveAddress();
    setShowForm(false);
  };

  const handleAddNew = () => {
    handleAddNewAddress();
    setShowForm(true);
    setSelectedAddressIndex(null);
  };

  const isFormValid = () => {
    return addresses.length > 0 && selectedAddressIndex !== null;
  };

  return (
    <>
      {/* Address Selection */}
      <div className="mb-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Select Delivery Address</h2>
          {!showForm && (
            <button
              onClick={handleAddNew}
              className="flex items-center gap-2 text-blue-600 hover:text-blue-700"
            >
              <Plus size={20} />
              Add New Address
            </button>
          )}
        </div>
        
        {addresses.map((addr, i) => (
          <button
            key={i}
            onClick={() => setSelectedAddressIndex(i)}
            className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
              selectedAddressIndex === i
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 bg-white hover:border-blue-300'
            }`}
          >
            <div className="flex justify-between  items-start">
              <div>
                <p className="font-bold">
                  {addr.firstName} {addr.lastName}{" "}
                  <span className="text-sm font-normal">({addr.phone})</span>
                </p>
                <p className="text-gray-700">
                  {addr.address}, {addr.city}, {addr.state} - <strong>{addr.zipCode}</strong>
                </p>
              </div>
              <div className="relative" ref={menuRef}>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpenMenu(openMenu === i ? null : i);
                  }}
                  className="p-1 hover:bg-gray-200 rounded"
                >
                  <MoreVertical size={20} />
                </button>
                {openMenu === i && (
                  <div className="absolute right-0 mt-2 w-28 bg-white border rounded shadow z-10">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleEdit(addr, i);
                        setOpenMenu(null);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100"
                    >
                      Edit
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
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
          </button>
        ))}
      </div>

      {/* Address Form */}
      {showForm && (
        <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
          <h2 className="text-xl font-semibold mb-4">
            {selectedAddressIndex !== null ? 'Edit Address' : 'Add New Address'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                First Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                required
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 h-12 px-4"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Last Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 h-12 px-4"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Phone <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 h-12 px-4"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Pincode <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="zipCode"
                value={formData.zipCode}
                onChange={handlePincodeChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 h-12 px-4"
              />
              {loadingLocation && <p className="text-sm text-gray-500">Fetching location...</p>}
              {locationError && <p className="text-sm text-red-500">{locationError}</p>}
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700">
                Address <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 h-12 px-4"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                City <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 h-12 px-4"
                readOnly
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                State <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="state"
                value={formData.state}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 h-12 px-4"
                readOnly
              />
            </div>
          </div>
          <div className="mt-6 flex space-x-4">
            <button
              onClick={onSaveAddress}
              className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition h-12 px-4"
            >
              Save Address
            </button>
            <button
              onClick={() => {
                setShowForm(false);
                setSelectedAddressIndex(null);
              }}
              className="text-blue-600 hover:underline"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Contact Info */}
      <div className="bg-white p-6 rounded-lg shadow-sm mt-6">
        <h2 className="text-xl font-semibold mb-4">Contact Info</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email for Order Tracking <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 h-12 px-4"
            />
          </div>
        </div>
        <div className="mt-4">
          <div className="flex items-center space-x-2 text-sm text-gray-600 mb-3">
            <Lock className="w-4 h-4" />
            <span>
              Your privacy is important to us. We'll only contact you if there's an
              issue with your order.
            </span>
          </div>
          <label className="flex items-center space-x-3">
            <input
              type="checkbox"
              name="getAlerts"
              checked={formData.getAlerts}
              onChange={handleInputChange}
              className="rounded text-blue-600"
            />
            <span>Get text alerts for your order on your mobile</span>
          </label>
        </div>
      </div>
    </>
  );
}

export default ShippingAddress;