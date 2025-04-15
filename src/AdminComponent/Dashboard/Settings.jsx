import { useState } from "react";

const Banner = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image: "",
    link: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("https://your-api.com/api/banners", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setMessage("Banner added successfully!");
        setFormData({ title: "", description: "", image: "", link: "" });
      } else {
        setMessage("Failed to add banner.");
      }
    } catch (error) {
      console.error("Error:", error);
      setMessage("An error occurred.");
    }

    setLoading(false);
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="max-w-5xl mx-auto bg-white shadow-md rounded-2xl p-6">
        {/* Header */}
        <div className="mb-6">
          <h2 className="text-lg font-bold">SettingsManagement</h2>
          <p className="text-gray-600">View and manage your settings.</p>
        </div>

        {/* Add Banner Form */}
        <div className="max-w-xl mb-8">
          <h2 className="text-2xl font-bold mb-4">Add New Banner</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="title"
              placeholder="Banner Title"
              value={formData.title}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded p-2"
              required
            />
            <textarea
              name="description"
              placeholder="Description"
              value={formData.description}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded p-2"
              rows="3"
              required
            />
            <input
              type="text"
              name="image"
              placeholder="Image URL"
              value={formData.image}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded p-2"
              required
            />
            <input
              type="text"
              name="link"
              placeholder="Link URL"
              value={formData.link}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded p-2"
              required
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              {loading ? "Adding..." : "Add Banner"}
            </button>
            {message && (
              <p
                className={`mt-2 text-sm ${
                  message.includes("successfully")
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {message}
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Banner;
