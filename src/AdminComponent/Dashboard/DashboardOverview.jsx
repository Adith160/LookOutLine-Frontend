import { ArrowUp, ArrowDown, RefreshCw , Cctv, ChevronsLeft, ChevronsRight  } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";


// Growth Chart Data
const growthData = [
  { year: 2020, growth: 15 },
  { year: 2021, growth: 22 },
  { year: 2022, growth: 18 },
  { year: 2023, growth: 25 },
  { year: 2024, growth: 30 },
];

const brands = [
  "HIKVISION", "CP PLUS", "GODREJ", "DAHUA", "HONEYWELL",
  "Hi Focus", "EZVIZ", "ezyKam+", "Tapo", "Seagate",
  "Western Digital", "Toshiba", "TP-Link", "Tenda", "Others",
];

const categories = ["Network Cameras", "NVRs"];

const Reports = () => {
  return (
    <div className="card mt-8">
      <h2 className="text-lg font-semibold text-secondary-900 mb-4">Growth Trend</h2>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={growthData}
            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="year" />
            <YAxis />
            <Tooltip formatter={(value) => `${value}%`} />
            <Area
              type="monotone"
              dataKey="growth"
              name="Growth Rate"
              stroke="#8884d8"
              fill="#8884d8"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

// --------------------------
// Main Dashboard Component
// --------------------------
export default function DashboardOverview() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const datePickerRef = useRef(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const productsPerPage = 10;
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  // Dashboard stats
  const [customerCount, setCustomerCount] = useState(0);
  const [orderCount, setOrderCount] = useState(0);
  const [inquiryCount, setInquiryCount] = useState(0);
  const [revenue, setRevenue] = useState(0);

  useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        // Fetch customers
        const customerRes = await fetch(`${backendUrl}/api/users/user`);
        const customerData = await customerRes.json();
        setCustomerCount(customerData.length || 0);

        // Fetch orders
        const orderRes = await fetch(`${backendUrl}/api/orders`);
        const orderData = await orderRes.json();
        setOrderCount(orderData.length || 0);

        const totalRevenue = orderData.reduce((acc, order) => acc + (order.totalAmount || 0), 0);
        setRevenue(totalRevenue);

        // Fetch inquiries
        const inquiryRes = await fetch(`${backendUrl}/api/inquiries`);
        const inquiryData = await inquiryRes.json();
        setInquiryCount(inquiryData.length || 0);
      } catch (err) {
        console.error("Error fetching stats:", err);
      }
    };

    fetchDashboardStats();
  }, []);


  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(`${backendUrl}/api/products`);
        if (!response.ok) throw new Error("Failed to fetch products");

        const data = await response.json();
        if (Array.isArray(data)) {
          setProducts(data);
        } else if (data.products && Array.isArray(data.products)) {
          setProducts(data.products);
        } else {
          console.error("Unexpected API response:", data);
          setProducts([]);
        }
      } catch (err) {
        console.error("Error fetching products:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const stats = [
    {
      label: "Customers",
      value: `${customerCount}`,
      change: "+",
      up: true,
      color: "from-purple-500 to-purple-300",
    },
    {
      label: "Orders",
      value: `${orderCount}`,
      change: "+",
      up: true,
      color: "from-blue-500 to-blue-300",
    },
    {
      label: "Inquiries",
      value: `${inquiryCount}`,
      change: "-",
      up: false,
      color: "from-red-500 to-red-300",
    },
    {
      label: "Revenue",
      value: `₹${revenue.toLocaleString()}`,
      change: "+",
      up: true,
      color: "from-pink-500 to-pink-300",
    },
  ];

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(0);
  };

  const filteredProducts = products.filter((product) => {
    if (!product) return false;

    const matchesSearch =
      product.productName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.sku?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.brand?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesBrand = !selectedBrand || product.brand === selectedBrand;
    const matchesCategory = !selectedCategory || product.category === selectedCategory;

    return matchesSearch && matchesBrand && matchesCategory;
  });

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const paginatedProducts = filteredProducts.slice(
    currentPage * productsPerPage,
    (currentPage + 1) * productsPerPage
  );

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Top Bar */}
      <div className="mb-6 flex items-center justify-between">
        <div className="relative flex items-center border border-gray-300 rounded-lg p-3 bg-white">
          <DatePicker
            selected={selectedDate}
            onChange={(date) => setSelectedDate(date)}
            dateFormat="MMMM d, yyyy"
            className="outline-none w-full"
            ref={datePickerRef}
          />
        </div>
        <button
          onClick={() => window.location.reload()}
          className="flex items-center gap-2 p-3 border border-gray-300 rounded-lg bg-white"
        >
          <RefreshCw className="w-5 h-5 text-blue-500" /> Refresh
        </button>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className={`bg-gradient-to-r ${stat.color} text-white p-10 rounded-2xl shadow-lg flex flex-col justify-between relative`}
          >
            <div className="text-3xl font-bold">{stat.value}</div>
            <div className="text-sm">{stat.label}</div>
            <div className="absolute top-2 right-2 bg-white text-gray-800 px-2 py-1 text-xs rounded-full flex items-center gap-1 shadow-sm">
              {stat.change}
              {stat.up ? (
                <ArrowUp className="w-4 h-4 text-green-500" />
              ) : (
                <ArrowDown className="w-4 h-4 text-red-500" />
              )}
            </div>
          </div>
        ))}
      </div>
      {/* Reports Chart */}
      <Reports />

      

      {/* Products Table */}
      <div className="mt-6 bg-white p-4 rounded-lg shadow-md overflow-x-auto">
        <div className="flex flex-wrap gap-6 py-8">
          <select
            value={selectedBrand}
            onChange={(e) => setSelectedBrand(e.target.value)}
            className="p-3 border border-gray-300 rounded-lg"
          >
            <option value="">All Brands</option>
            {brands.map((brand) => (
              <option key={brand} value={brand}>
                {brand}
              </option>
            ))}
          </select>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="p-3 border border-gray-300 rounded-lg"
          >
            <option value="">All Categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={handleSearch}
            className="p-3 w-60 border border-gray-300 rounded-lg"
          />
      </div>
        {loading ? (
          <p className="text-center text-gray-500">Loading products...</p>
        ) : error ? (
          <p className="text-center text-red-500">{error}</p>
        ) : (
          <>
            {/* <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-gray-500 text-sm">
                  <th className="px-6 py-3">Product Name</th>
                  <th className="px-6 py-3">Brand</th>
                  <th className="px-6 py-3">Category</th>
                  <th className="px-6 py-3">SKU</th>
                  <th className="px-6 py-3">Price</th>
                  <th className="px-6 py-3">Stock</th>
                </tr>
              </thead>
              <tbody>
                {paginatedProducts.length > 0 ? (
                  paginatedProducts.map((product) => (
                    <tr key={product.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">{product?.productName || "N/A"}</td>
                      <td className="px-6 py-4">{product?.brand || "N/A"}</td>
                      <td className="px-6 py-4">{product?.category || "N/A"}</td>
                      <td className="px-6 py-4">{product?.sku || "N/A"}</td>
                      <td className="px-6 py-4">₹{product?.price ?? "N/A"}</td>
                      <td className="px-6 py-4">{product?.stockQuantity ?? "N/A"}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="px-6 py-4 text-center text-gray-500">
                      No products found
                    </td>
                  </tr>
                )}
              </tbody>
            </table> */}
            <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-left text-gray-500 text-sm border-b">
              <th className="px-6 py-3 font-medium">Product Image</th>
                <th className="px-6 py-3 font-medium">Product Name</th>
                <th className="px-6 py-3 font-medium">Brand</th>
                <th className="px-6 py-3 font-medium">Category</th>
                <th className="px-6 py-3 font-medium">SKU</th>
                <th className="px-6 py-3 font-medium">Price</th>
                {/* <th className="px-6 py-3 font-medium">Quantity</th> */}
              </tr>
            </thead>
            <tbody>
            {paginatedProducts.length > 0 ? (
                  paginatedProducts.map((product) => (
                    <tr key={product._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                          {product.imageUrls?.[0] ? (
                            <img
                              src={product.imageUrls[0]}
                              alt={product.productName}
                              className="w-10 h-10 rounded-md bg-gray-100 flex items-center justify-center mr-3 border border-gray-400"
                            />
                          ) : (
                          
                            <span className="w-10 h-10 rounded-md bg-gray-100 flex items-center justify-center mr-3 border border-gray-400">
                             <Cctv />
                            </span>
                          )}
                        </td>
                      <td className="px-6 py-4 text-gray-500">{product?.productName || "N/A"}</td>
                      <td className="px-6 py-4 text-gray-500">{product?.brand || "N/A"}</td>
                      <td className="px-6 py-4 text-gray-500">{product?.category || "N/A"}</td>
                      <td className="px-6 py-4 text-gray-500">{product?.sku || "N/A"}</td>
                      <td className="px-6 py-4 text-gray-500">₹{product?.price ?? "N/A"}</td>
                      {/* <td className="px-6 py-4 text-gray-500">{product?.stockQuantity ?? "N/A"}</td> */}
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="px-6 py-4 text-center text-gray-500">
                      No products found
                    </td>
                  </tr>
                )}
              </tbody>
            </table> 

            {/* Pagination */}
            <div className="flex justify-between items-center mt-4">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 0))}
                disabled={currentPage === 0}
                className="px-4 py-2 bg-blue-500 text-white rounded disabled:opacity-50"
              >
                <ChevronsLeft/>
              </button>
              <span className="text-sm text-gray-600">
                Page {currentPage + 1} of {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages - 1))}
                disabled={currentPage === totalPages - 1}
                className="px-4 py-2 bg-blue-500 text-white rounded disabled:opacity-50"
              >
                <ChevronsRight/>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
