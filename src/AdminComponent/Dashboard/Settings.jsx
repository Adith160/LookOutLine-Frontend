import { useState, useRef } from "react";
import { Trash2, Pencil } from 'lucide-react';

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
      <div className="max-w-8xl bg-white shadow-md rounded-2xl p-6">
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
          <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-left text-gray-500 text-sm border-b">
                <th className="px-6 py-3 font-medium">Preview</th>
                <th className="px-6 py-3 font-medium">Filename</th>
                <th className="px-6 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {images.map((img, index) => (
                <tr key={index} className="">
                  <td className="px-6 py-4 text-gray-500">
                    <img
                      src={URL.createObjectURL(img)}
                      alt={`img-${index}`}
                      className="w-16 h-16 object-cover rounded"
                    /> 
                  </td>
                  <td className="px-6 py-4 text-gray-500 ">{img.name}</td>
                  <td className="px-6 py-4 flex">
                    <button
                      onClick={() => triggerEdit(index)}
                      className="text-blue-500 cursor-pointer"
                    >
                      <Pencil  className='w-5 h-5'/>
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
                      className="ml-2 text-green-500 cursor-pointer"><Trash2 className='w-5 h-5' />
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

