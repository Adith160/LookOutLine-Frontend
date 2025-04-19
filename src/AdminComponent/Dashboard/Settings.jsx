import { useState, useRef } from "react";

const Banner = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const fileInputRefs = useRef({}); // For dynamic edit file inputs

  // Handle file selection
  const handleImageChange = (e) => {
    const selected = Array.from(e.target.files);
    setImages((prev) => [...prev, ...selected]);
  };

  // Remove image
  const handleRemove = (index) => {
    const updated = [...images];
    updated.splice(index, 1);
    setImages(updated);
  };

  // Trigger hidden file input for editing
  const triggerEdit = (index) => {
    if (fileInputRefs.current[index]) {
      fileInputRefs.current[index].click();
    }
  };

  // Handle replacing image
  const handleEditImage = (e, index) => {
    const file = e.target.files[0];
    if (file) {
      const updated = [...images];
      updated[index] = file;
      setImages(updated);
    }
  };

  // Submit all images
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const formDataToSend = new FormData();
    images.forEach((image) => {
      formDataToSend.append("images", image);
    });

    try {
      const res = await fetch("https://your-api.com/api/banners", {
        method: "POST",
        body: formDataToSend,
      });

      if (res.ok) {
        setMessage("Images uploaded successfully!");
        setImages([]);
      } else {
        setMessage("Failed to upload images.");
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
        <h2 className="text-2xl font-bold mb-4">Upload and Manage Images</h2>

        {/* Upload input */}
        <form onSubmit={handleSubmit} className="space-y-4 mb-6">
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleImageChange}
            className="w-full border border-gray-300 rounded p-2"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            {loading ? "Uploading..." : "Upload Images"}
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

        {/* Image Preview Slider */}
        {images.length > 0 && (
          <div className="overflow-x-auto whitespace-nowrap mb-6">
            {images.map((img, i) => (
              <img
                key={i}
                src={URL.createObjectURL(img)}
                alt={`preview-${i}`}
                className="inline-block w-32 h-32 object-cover rounded mr-2 border"
              />
            ))}
          </div>
        )}

        {/* Image Table */}
        {images.length > 0 && (
          <table className="min-w-full table-auto border border-gray-300">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="px-4 py-2 border">Preview</th>
                <th className="px-4 py-2 border">Filename</th>
                <th className="px-4 py-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {images.map((img, index) => (
                <tr key={index} className="border-t">
                  <td className="px-4 py-2 border">
                    <img
                      src={URL.createObjectURL(img)}
                      alt={`img-${index}`}
                      className="w-16 h-16 object-cover rounded"
                    /> 
                  </td>
                  <td className="px-4 py-2 border">{img.name}</td>
                  <td className="px-4 py-2 flex space-x-2">
                    <button
                      onClick={() => triggerEdit(index)}
                      className="bg-yellow-500 text-white px-2 py-1 rounded text-sm"
                    >
                      Edit
                    </button>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      ref={(el) => (fileInputRefs.current[index] = el)}
                      onChange={(e) => handleEditImage(e, index)}
                    />
                    <button
                      onClick={() => handleRemove(index)}
                      className="bg-red-500 text-white px-2 py-1 rounded text-sm"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Banner;

