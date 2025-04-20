import { useState, useEffect } from "react";
import Services from "./Services";
import axios from "axios";
import { Cctv, ChevronsLeft, ChevronsRight, Pencil , View , Trash2  } from "lucide-react";

export default function Products() {
  const [showForm, setShowForm] = useState(false);
  const [showServices, setShowServices] = useState(false);
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBrand] = useState("");
  const [selectedCategory] = useState("");
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [productData, setProductData] = useState({
    productName: "",
    sku: "",
    category: "",
    brand: "",
    shortDescription: "",
    price: "",
    // stockQuantity: "",
    productCategory: "",
    channels: "",
    cameraType: "",
    megapixel: "",
    audio: "",
    smpsChannels: "",
    poeChannels: "",
    storageType: "",
    storageCapacity: "",
    imageUrls: ["", "", "", ""],
    keySpecs: "",
  });

  const handleAddProduct = () => {
    setShowForm(true);
    setShowServices(false);
  };

  const handleAddServices = () => {
    setShowServices(true);
    setShowForm(false);
  };

  const handleCloseForm = () => {
    setShowForm(false);
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const filteredProducts =
    searchTerm || selectedBrand || selectedCategory
      ? products.filter((product) => {
          if (!product) return false;
          const matchesSearch =
            product.productName
              ?.toLowerCase()
              .includes(searchTerm.toLowerCase()) ||
            product.sku?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.brand?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.category?.toLowerCase().includes(searchTerm.toLowerCase());
          const matchesBrand =
            !selectedBrand || product.brand === selectedBrand;
          const matchesCategory =
            !selectedCategory || product.category === selectedCategory;
          return matchesSearch && matchesBrand && matchesCategory;
        })
      : products;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProductData({ ...productData, [name]: value });
  };

  const handleView = (product) => setSelectedProduct(product);
  const handleEdit = (product) => {
    setProductData(product);
    setShowForm(true);
    setShowServices(false);
  };

  const handleDelete = async (productId) => {
    if (!window.confirm("Are you sure you want to delete this product?"))
      return;
    try {
      await axios.delete(
        `https://lookoutline-backend-pv4l.onrender.com/api/products/${productId}`
      );
      alert("Product deleted successfully!");
      fetchProducts();
    } catch (error) {
      console.error("Error deleting product:", error);
      alert("Failed to delete product.");
    }
  };
  const handleSubmit = async () => {
    try {
      if (productData._id) {
        await axios.put(
          `${backendUrl}/api/products/${productData._id}`, // ✅ corrected URL
          productData
        );
        alert("Product updated successfully!");
      } else {
        await axios.post(`${backendUrl}/api/products`, productData);
        alert("Product added successfully!");
      }

      setShowForm(false);
      setProductData({
        productName: "",
        sku: "",
        category: "",
        brand: "",
        shortDescription: "",
        price: "",
        // stockQuantity: "",
        productCategory: "",
        channels: "",
        cameraType: "",
        megapixel: "",
        audio: "",
        smpsChannels: "",
        poeChannels: "",
        storageType: "",
        storageCapacity: "",
        imageUrls: ["", "", "", ""],
        keySpecs: "",
      });
      fetchProducts();
    } catch (error) {
      console.error("Error saving product:", error);
      if (productData._id) {
        alert("Failed to update product. Please try again.");
      } else {
        alert("Failed to add product. Please try again.");
      }
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/products`);
      const data = Array.isArray(response.data)
        ? response.data
        : response.data.products || [];
      setProducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
      setProducts([]);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg">
      {!showServices ? (
        <>
          <h2 className="text-lg font-bold mb-4">Products Management</h2>
          <p className="mb-4">Manage and view all your products here.</p>
          <div className="flex space-x-4 mb-6">
          <button
  onClick={() => {
    setProductData({
      productName: "",
      sku: "",
      category: "",
      brand: "",
      shortDescription: "",
      price: "",
      // stockQuantity: "",
      productCategory: "",
      channels: "",
      cameraType: "",
      megapixel: "",
      audio: "",
      smpsChannels: "",
      poeChannels: "",
      storageType: "",
      storageCapacity: "",
      imageUrls: ["", "", "", ""],
      keySpecs: "",
    });
    setShowForm(true);
  }}
  className="bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600"
>
  Add Product
</button>
            <button
              onClick={handleAddServices}
              className="bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600"
            >
              Add Services
            </button>
          </div>

          {showForm && (
            <div className="mt-6 bg-gray-50 p-6 rounded-2xl shadow-md">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold">Add Product</h3>
                <button
                  onClick={handleCloseForm}
                  className="text-blue-500 hover:underline"
                >
                  Close
                </button>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  name="productName"
                  value={productData.productName}
                  onChange={handleChange}
                  placeholder="* Product Name"
                  className="p-2 border rounded-lg"
                />
                <input
                  type="text"
                  name="sku"
                  value={productData.sku}
                  onChange={handleChange}
                  placeholder="SKU / Model Number"
                  className="p-2 border rounded-lg"
                />
                <select
                  name="category"
                  value={productData.category}
                  onChange={handleChange}
                  className="p-2 border rounded-lg"
                >
                  <option value="">Select Category</option>
                  <option>Network Cameras</option>
                  <option>NVRs</option>
                </select>
                <select
                  name="brand"
                  value={productData.brand}
                  onChange={handleChange}
                  className="p-2 border rounded-lg"
                >
                  <option value="">Select Brand</option>
                  <option>HIKVISION</option>
                  <option>CP PLUS</option>
                  <option>GODREJ</option>
                  <option>DAHUA</option>
                  <option>HONEYWELL</option>
                  <option>Hi Focus</option>
                  <option>EZVIZ</option>
                  <option>ezyKam+</option>
                  <option>Tapo</option>
                  <option>Seagate</option>
                  <option>Western Digital</option>
                  <option>Toshiba</option>
                  <option>TP-Link</option>
                  <option>Tenda</option>
                  <option>Others</option>
                </select>
                <textarea
                  name="shortDescription"
                  value={productData.shortDescription}
                  onChange={handleChange}
                  placeholder="Short Description"
                  className="p-2 border rounded-lg w-full"
                  rows="2"
                ></textarea>
                <input
                  type="number"
                  name="price"
                  value={productData.price}
                  onChange={handleChange}
                  placeholder="Price"
                  className="p-2 border rounded-lg"
                />
                <div className="flex space-x-4">
                  {/* <input
                    type="number"
                    name="stockQuantity"
                    value={productData.stockQuantity}
                    onChange={handleChange}
                    placeholder="Stock Quantity"
                    className="p-2 border rounded-lg"
                  /> */}
                  <select
                    name="productCategory"
                    value={productData.productCategory}
                    onChange={handleChange}
                    className="p-2 border rounded-lg"
                  >
                    <option value="">Select Product Category</option>
                    <option>Camera</option>
                    <option>NVR</option>
                    <option>DVR</option>
                    <option>Storage</option>
                    <option>SMPS</option>
                    <option>Accessories</option>
                    <option>Poe Switch</option>
                  </select>
                  {(productData.productCategory === "NVR" ||
                    productData.productCategory === "DVR") && (
                    <select
                      name="channels"
                      value={productData.channels}
                      onChange={handleChange}
                      className="p-2 border rounded-lg"
                    >
                      <option value="">Select Channels</option>
                      <option>4</option>
                      <option>8</option>
                      <option>16</option>
                      <option>32</option>
                    </select>
                  )}
                  {productData.productCategory === "Camera" && (
                    <>
                      <select
                        name="cameraType"
                        value={productData.cameraType}
                        onChange={handleChange}
                        className="p-2 border rounded-lg"
                      >
                        <option value="">Select Camera Type</option>
                        <option>IP</option>
                        <option>Analog</option>
                      </select>
                      <select
                        name="megapixel"
                        value={productData.megapixel}
                        onChange={handleChange}
                        className="p-2 border rounded-lg"
                      >
                        <option value="">Select Megapixel</option>
                        <option>2</option>
                        <option>5</option>
                        <option>8</option>
                      </select>
                      <select
                        name="audio"
                        value={productData.audio}
                        onChange={handleChange}
                        className="p-2 border rounded-lg"
                      >
                        <option value="">Audio</option>
                        <option>Yes</option>
                        <option>No</option>
                      </select>
                    </>
                  )}
                  {productData.productCategory === "SMPS" && (
                    <select
                      name="smpsChannels"
                      value={productData.smpsChannels}
                      onChange={handleChange}
                      className="p-2 border rounded-lg"
                    >
                      <option value="">Select Channels</option>
                      <option>4</option>
                      <option>8</option>
                      <option>16</option>
                    </select>
                  )}
                  {productData.productCategory === "Poe Switch" && (
                    <select
                      name="poeChannels"
                      value={productData.poeChannels}
                      onChange={handleChange}
                      className="p-2 border rounded-lg"
                    >
                      <option value="">Select Ports</option>
                      <option>4</option>
                      <option>8</option>
                      <option>16</option>
                      <option>24</option>
                      <option>4+2</option>
                      <option>8+2</option>
                      <option>16+2</option>
                    </select>
                  )}
                </div>
                {/* <div className="col-span-2">
                  <label className="block mb-2">Product Images (URLs)</label>
                  {productData.imageUrls.map((url, index) => (
                    <input
                      key={index}
                      type="url"
                      name={`imageUrl${index}`}
                      value={url}
                      onChange={(e) => {
                        const newUrls = [...productData.imageUrls];
                        newUrls[index] = e.target.value;
                        setProductData({ ...productData, imageUrls: newUrls });
                      }}
                      placeholder={`Image URL ${index + 1}`}
                      className="p-2 border rounded-lg w-full mb-2"
                    />
                  ))}
                </div> */}
                <div className="col-span-2">
  <label className="block mb-2">Product Images</label>
  {[0, 1, 2, 3].map((index) => (
    <input
      key={index}
      type="file"
      accept="image/*"
      onChange={(e) => {
        const files = [...(productData.imageFiles || [])];
        files[index] = e.target.files[0]; // only one file per input
        setProductData({ ...productData, imageFiles: files });
      }}
      className="p-2 border rounded-lg w-full mb-2"
    />
  ))}

  <div className="flex flex-wrap gap-2 mt-2">
    {productData.imageFiles?.map((file, index) =>
      file ? (
        <div key={index} className="w-24 h-24 overflow-hidden border rounded">
          <img
            src={URL.createObjectURL(file)}
            alt={`preview-${index}`}
            className="object-cover w-full h-full"
          />
        </div>
      ) : null
    )}
  </div>
</div>

                <div className="col-span-2">
                  <label className="block mb-2">Key Specifications</label>
                  <textarea
                    name="keySpecs"
                    value={productData.keySpecs}
                    onChange={handleChange}
                    placeholder="Add key specifications here..."
                    className="p-2 border rounded-lg w-full"
                    rows="4"
                  ></textarea>
                </div>
              </div>
              <div className="mt-4 flex gap-4">
                <button
                  onClick={handleSubmit}
                  className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded"
                >
                  {productData._id ? "Update Product" : "Submit Product"}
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

          {/* Product List */}
          <div className="mt-10">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">All Products</h3>
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={handleSearch}
                className="p-3 w-60 border border-gray-300 rounded-lg"
              />
            </div>

            {/* view details */}
        {selectedProduct && (
          <div className="fixed inset-0 bg-gray-600 flex justify-center items-center">
            <div className="bg-white p-6 rounded-lg w-96">
              <h2 className="text-xl font-semibold">Product Details</h2>
              <p><strong>Name:</strong> {selectedProduct.productName}</p>
              <p><strong>Price:</strong> ${selectedProduct.price}</p>
              <p><strong>SKU:</strong> {selectedProduct.sku}</p>
              <p><strong>Purchases:</strong> {selectedProduct.purchases}</p>
              <button onClick={() => setSelectedProduct(null)} className="mt-4 bg-gray-500 text-white p-2 rounded cursor-pointer">Cancel</button>
            </div>
          </div>
        )}

            {products.length === 0 ? (
              <p className="text-gray-500">No products available.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="text-left text-gray-500 text-sm border-b">
                      <th className="px-6 py-3 font-medium">Image</th>
                      <th className="px-6 py-3 font-medium">Name</th>
                      <th className="px-6 py-3 font-medium">Brand</th>
                      <th className="px-6 py-3 font-medium">Category</th>
                      <th className="px-6 py-3 font-medium">Price</th>
                      <th className="px-6 py-3 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.map((product) => (
                      <tr key={product._id} className="hover:bg-gray-50">
                        <td className="px-4 py-2">
                          {product.imageUrls?.[0] ? (
                            <img
                              src={product.imageUrls[0]}
                              alt={product.productName}
                              className="w-10 h-10 rounded-md bg-gray-100 flex items-center justify-center mr-3 border border-gray-400"
                            />
                          ) : (
                            <span className="w-8 h-8 rounded-md bg-gray-100 flex items-center justify-center mr-3 border border-gray-400">
                              <Cctv />
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-gray-500">
                          {product.productName}
                        </td>
                        <td className="px-6 py-4 text-gray-500">{product.brand}</td>
                        <td className="px-6 py-4 text-gray-500">
                          {product.category}
                        </td>
                        <td className="px-6 py-4 text-gray-500">₹{product.price}</td>
                        <td className="px-6 py-4 flex">
                  <button onClick={() => handleView(product)} className="text-blue-500 cursor-pointer"><View  className='w-5 h-5'/></button>
                  <button onClick={() => handleEdit(product)} className="ml-2 text-green-500 cursor-pointer"><Pencil className='w-5 h-5' /></button>
                  <button onClick={() => handleDelete(product._id)} className="ml-2 text-red-500 cursor-pointer"><Trash2 className='w-5 h-5' /></button>
                </td>
                       
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      ) : (
        <div>
          <div className="mb-4">
            <button
              onClick={() => setShowServices(false)}
              className="flex items-center text-blue-500 hover:underline"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 mr-1"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              Back to Products
            </button>
          </div>
          <Services />
        </div>
      )}
    </div>
  );
}
