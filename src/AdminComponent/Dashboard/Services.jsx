import { useState, useEffect } from 'react';

export default function Services() {
  const [showForm, setShowForm] = useState(true); // Default to true to show form immediately
  const [serviceData, setServiceData] = useState({
    serviceName: '',
    category: '',
    price: '',
    description: '',
    imageUrls: ['', '', ''],
  });

  const handleAddService = () => {
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setServiceData({ ...serviceData, [name]: value });
  };

  const handleSubmit = () => {
    console.log('Service Data:', serviceData);
  };

 
  return (
    <div className="bg-white rounded-2xl">
      <h2 className="text-lg font-bold mb-4">Services Management</h2>
      <p className="mb-4">Manage and view all your services here.</p>
      {!showForm && (
        <button 
          onClick={handleAddService} 
          className="bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600">
          Add Service
        </button>
      )}

      {showForm && (
        <div className="mt-6 bg-gray-50 p-6 rounded-2xl shadow-md">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold">Add Service</h3>
            <button onClick={handleCloseForm} className="text-blue-500 hover:underline">Close</button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <input 
              type="text" 
              name="serviceName" 
              value={serviceData.serviceName} 
              onChange={handleChange} 
              placeholder="* Service Name" 
              className="p-2 border rounded-lg" 
            />
            <select 
              name="category" 
              value={serviceData.category} 
              onChange={handleChange} 
              className="p-2 border rounded-lg">
              <option value="">Select Category</option>
              <option>Installation</option>
              <option>Maintenance</option>
              <option>Repair</option>
              <option>AMC</option>
            </select>
            <input 
              type="number" 
              name="price" 
              value={serviceData.price} 
              onChange={handleChange} 
              placeholder="Price" 
              className="p-2 border rounded-lg" 
            />
            <textarea 
              name="description" 
              value={serviceData.description} 
              onChange={handleChange} 
              placeholder="Service Description" 
              className="p-2 border rounded-lg w-full" 
              rows="3">
            </textarea>
            <div className="col-span-2">
              <label className="block mb-2">Service Images (URLs)</label>
              {serviceData.imageUrls.map((url, index) => (
                <input 
                  key={index} 
                  type="url" 
                  name={`imageUrl${index}`} 
                  value={url} 
                  onChange={(e) => {
                    const newUrls = [...serviceData.imageUrls];
                    newUrls[index] = e.target.value;
                    setServiceData({ ...serviceData, imageUrls: newUrls });
                  }} 
                  placeholder={`Image URL ${index + 1}`} 
                  className="p-2 border rounded-lg w-full mb-2" 
                />
              ))}
            </div>
          </div>
          <div className="mt-4 flex gap-4">
            <button onClick={handleSubmit} className="bg-blue-500 text-white px-4 py-2 rounded-lg">Submit Service</button>
            <button onClick={handleCloseForm} className="bg-gray-200 px-4 py-2 rounded-lg">Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}