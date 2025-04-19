import { useState, useEffect } from "react";
import axios from "axios";

export default function Services() {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const [services, setServices] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [serviceData, setServiceData] = useState({
    title: "",
    description: "",
    image: "",
    price: "",
    serviceImage: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setServiceData({ ...serviceData, [name]: value });
  };

  const fetchServices = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/services`);
      setServices(Array.isArray(res.data) ? res.data : res.data.services || []);
    } catch (err) {
      console.error("Error fetching services:", err);
    }
  };

  const handleEdit = (service) => {
    setServiceData(service);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this service?")) return;
    try {
      await axios.delete(`${backendUrl}/api/services/${id}`);
      alert("Service deleted!");
      fetchServices();
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  const handleSubmit = async () => {
    try {
      if (serviceData._id) {
        await axios.put(`${backendUrl}/api/services/${serviceData._id}`, serviceData);
        alert("Service updated!");
      } else {
        await axios.post(`${backendUrl}/api/services`, serviceData);
        alert("Service added!");
      }
      setServiceData({
        title: "",
        description: "",
        image: "",
        price: "",
        serviceImage: ""
      });
      setShowForm(false);
      fetchServices();
    } catch (err) {
      console.error("Submit failed:", err);
      alert("Something went wrong. Try again.");
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const filteredServices = searchTerm
    ? services.filter(service =>
        service.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.description?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : services;

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg">
      <h2 className="text-xl font-bold mb-4">Services Management</h2>
      <div className="flex space-x-4 mb-4">
      <button
  onClick={() => {
    setServiceData({
      title: "",
      description: "",
      image: "",
      price: "",
      serviceImage: ""
    });
    setShowForm(true);
  }}
  className="bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600"
>
  Add Service
</button>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search services..."
          className="p-2 border rounded-lg"
        />
      </div>

      {showForm && (
        <div className="bg-gray-50 p-6 rounded-xl shadow mb-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">
              {serviceData._id ? "Edit Service" : "Add Service"}
            </h3>
            <button
              onClick={() => setShowForm(false)}
              className="text-blue-500 hover:underline"
            >
              Close
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <input
              name="title"
              value={serviceData.title}
              onChange={handleChange}
              placeholder="Service Title"
              className="p-2 border rounded"
            />
            <input
              name="price"
              value={serviceData.price}
              onChange={handleChange}
              placeholder="Price"
              type="number"
              className="p-2 border rounded"
            />
            {/* <input
              name="image"
              value={serviceData.image}
              onChange={handleChange}
              placeholder="Image URL"
              className="p-2 border rounded"
            />
            <input
              name="serviceImage"
              value={serviceData.serviceImage}
              onChange={handleChange}
              placeholder="Service Icon URL"
              className="p-2 border rounded"
            /> */}
            <input
  type="file"
  accept="image/*"
  onChange={(e) => {
    const file = e.target.files[0];
    setServiceData({ ...serviceData, image: file });
  }}
  className="p-2 border rounded w-full mb-2"
/>

<input
  type="file"
  accept="image/*"
  onChange={(e) => {
    const file = e.target.files[0];
    setServiceData({ ...serviceData, serviceImage: file });
  }}
  className="p-2 border rounded w-full mb-2"
/>

            <textarea
              name="description"
              value={serviceData.description}
              onChange={handleChange}
              placeholder="Service Description"
              className="col-span-2 p-2 border rounded"
              rows="4"
            ></textarea>
          </div>
          <div className="mt-4 flex gap-4">
            <button
              onClick={handleSubmit}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              {serviceData._id ? "Update Service" : "Submit Service"}
            </button>
            <button
              onClick={() => setShowForm(false)}
              className="bg-gray-300 px-4 py-2 rounded"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Services Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300 rounded-xl">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left px-4 py-2 border-b">Image</th>
              <th className="text-left px-4 py-2 border-b">Title</th>
              <th className="text-left px-4 py-2 border-b">Price</th>
              <th className="text-left px-4 py-2 border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredServices.map((service) => (
              <tr key={service._id} className="hover:bg-gray-50">
                <td className="px-4 py-2 border-b">
                  {service.image ? (
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-20 h-16 object-cover rounded"
                    />
                  ) : (
                    <span className="text-gray-400 italic">No Image</span>
                  )}
                </td>
                <td className="px-4 py-2 border-b">{service.title}</td>
                <td className="px-4 py-2 border-b">₹{service.price}</td>
                <td className="px-4 py-2 border-b space-x-2">
                  <button
                    onClick={() => handleEdit(service)}
                    className="bg-yellow-400 text-white px-2 py-1 rounded hover:bg-yellow-500"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(service._id)}
                    className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {filteredServices.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center text-gray-500 py-4">
                  No services found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
