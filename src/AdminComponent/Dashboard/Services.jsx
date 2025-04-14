import { useState, useEffect } from "react";

export default function Services() {
  const [showForm, setShowForm] = useState(false);
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const [serviceData, setServiceData] = useState({
    id: "",
    title: "",
    description: "",
    image: "",
    price: "",
    serviceImage: null,
  });
  const [services, setServices] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = () => {
    fetch(`${backendUrl}/api/services?t=${Date.now()}`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setServices(data);
        } else if (Array.isArray(data.services)) {
          setServices(data.services);
        } else {
          setServices([]);
        }
      })
      .catch((err) => {
        console.error("Error fetching services:", err);
        setServices([]);
      });
  };

  const handleAddService = () => {
    setIsEditing(false);
    setEditId(null);
    setServiceData({
      id: "",
      title: "",
      description: "",
      image: "",
      price: "",
      serviceImage: null,
    });
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setIsEditing(false);
    setEditId(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setServiceData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setServiceData((prev) => ({ ...prev, serviceImage: e.target.files[0] }));
  };

  const handleSubmit = () => {
    const formData = new FormData();
    formData.append("id", serviceData.id);
    formData.append("title", serviceData.title);
    formData.append("description", serviceData.description);
    formData.append("image", serviceData.image);
    formData.append("price", serviceData.price);

    // Only add the file if it exists
    if (serviceData.serviceImage) {
      formData.append("serviceImage", serviceData.serviceImage);
    }

    const url = isEditing
      ? `${backendUrl}/api/services/${editId}`
      : `${backendUrl}/api/services`;

    const method = isEditing ? "PUT" : "POST";

    fetch(url, {
      method,
      body: formData,
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to submit service");
        return res.json();
      })
      .then(() => {
        alert(isEditing ? "Service updated successfully!" : "Service added!");
        fetchServices();
        handleCloseForm();
      })
      .catch((err) => {
        console.error("Error submitting service:", err);
        alert("Something went wrong. Please try again.");
      });
  };

  const handleEdit = (service) => {
    setIsEditing(true);
    setEditId(service._id);
    setServiceData({
      id: service.id,
      title: service.title,
      description: service.description,
      image: service.image,
      price: service.price,
      serviceImage: null, // new file will be uploaded optionally
    });
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this service?")) {
      fetch(`${backendUrl}/api/services/${id}`, {
        method: "DELETE",
      })
        .then(() => {
          alert("Service deleted.");
          fetchServices();
        })
        .catch((err) => {
          console.error("Error deleting service:", err);
          alert("Error deleting service");
        });
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow">
      <h2 className="text-lg font-bold mb-4">Services Management</h2>
      <p className="mb-4">Manage and view all your services here.</p>

      {!showForm && (
        <button
          onClick={handleAddService}
          className="bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600 mb-6"
        >
          Add Service
        </button>
      )}

      {showForm && (
        <div className="mb-8 bg-gray-50 p-6 rounded-2xl shadow-md">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold">
              {isEditing ? "Edit Service" : "Add Service"}
            </h3>
            <button
              onClick={handleCloseForm}
              className="text-blue-500 hover:underline"
            >
              Close
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <input
              type="number"
              name="id"
              value={serviceData.id}
              onChange={handleChange}
              placeholder="ID"
              className="p-2 border rounded-lg"
            />
            <input
              type="text"
              name="title"
              value={serviceData.title}
              onChange={handleChange}
              placeholder="Title"
              className="p-2 border rounded-lg"
            />
            <input
              type="text"
              name="image"
              value={serviceData.image}
              onChange={handleChange}
              placeholder="External Image URL"
              className="p-2 border rounded-lg"
            />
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
              placeholder="Description"
              className="p-2 border rounded-lg col-span-2"
              rows="3"
            />
            <div className="col-span-2">
              <label className="block mb-2">Upload Service Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="p-2 border rounded-lg w-full"
              />
            </div>
          </div>
          <div className="mt-4 flex gap-4">
            <button
              onClick={handleSubmit}
              className="bg-blue-500 text-white px-4 py-2 rounded-lg"
            >
              {isEditing ? "Update Service" : "Submit Service"}
            </button>
            <button
              onClick={handleCloseForm}
              className="bg-gray-200 px-4 py-2 rounded-lg"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <h3 className="text-lg font-semibold mb-3">All Services</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left border">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 border">ID</th>
              <th className="p-2 border">Title</th>
              <th className="p-2 border">Image</th>
              <th className="p-2 border">Price</th>
              <th className="p-2 border">Description</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {Array.isArray(services) && services.length > 0 ? (
              services.map((service) => (
                <tr key={service._id} className="border-t">
                  <td className="p-2 border">{service.id}</td>
                  <td className="p-2 border">{service.title}</td>
                  <td className="p-2 border">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-16 h-16 object-cover rounded"
                    />
                  </td>
                  <td className="p-2 border">₹{service.price}</td>
                  <td className="p-2 border">{service.description}</td>
                  <td className="p-2 flex gap-2">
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
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center p-4 text-gray-500">
                  No services found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
