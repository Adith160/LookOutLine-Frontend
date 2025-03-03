import { ArrowUp, ArrowDown, EllipsisVertical, ChevronDown, RefreshCw, Pencil, Search } from "lucide-react";
import { useState, useRef } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const stats = [
  { label: "Subscribers", value: "12k", change: "100", up: true, color: "from-purple-500 to-purple-300" },
  { label: "Orders", value: "50k", change: "10k", up: true, color: "from-blue-500 to-blue-300" },
  { label: "Inquiries", value: "10", change: "5", up: false, color: "from-red-500 to-red-300" },
  { label: "Revenue", value: "108k", change: "50k", up: true, color: "from-pink-500 to-pink-300" },
];

const initialProducts = [
  { id: 1, name: "CCTV", date: "Dec 19, 2024", sku: "PDH88801", price: "$30.00", purchases: 88, icon: '📹' },
  { id: 2, name: "DVR", date: "Nov 8, 2024", sku: "WUK68581", price: "$8.00", purchases: 68, icon: '📦' },
  { id: 3, name: "Cables", date: "Nov 1, 2024", sku: "IUK167281", price: "$8.00", purchases: 53, icon: '🔌' },
  { id: 4, name: "E-commerce", date: "Mar 6, 2024", sku: "EWT81201", price: "$10.00", purchases: 48, icon: '🛒' },
  { id: 5, name: "Wireframing Kit", date: "Feb 18, 2024", sku: "WKP98165", price: "$8.00", purchases: 51, icon: '📝' },
  { id: 6, name: "Security Cameras", date: "Jan 15, 2024", sku: "SCM12345", price: "$45.00", purchases: 72, icon: '📹' },
  { id: 7, name: "Motion Sensors", date: "Jan 10, 2024", sku: "MSR67890", price: "$22.00", purchases: 63, icon: '📡' },
  { id: 8, name: "Alarm Systems", date: "Dec 28, 2023", sku: "ALS54321", price: "$120.00", purchases: 41, icon: '🔔' },
  { id: 9, name: "Smart Locks", date: "Dec 15, 2023", sku: "SLK98765", price: "$85.00", purchases: 57, icon: '🔒' },
  { id: 10, name: "Surveillance Kit", date: "Nov 20, 2023", sku: "SVK24680", price: "$199.00", purchases: 38, icon: '🎥' },
  { id: 12, name: "Surveillance Kit", date: "Nov 20, 2023", sku: "SVK24680", price: "$199.00", purchases: 38, icon: '🎥' }
];

export default function DashboardOverview() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const datePickerRef = useRef(null);
  const [products, setProducts] = useState(initialProducts);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const productsPerPage = 5;

  const iconColors = {
    '📹': 'bg-green-100',
    '📦': 'bg-orange-100',
    '🔌': 'bg-green-100',
    '🛒': 'bg-purple-100',
    '📝': 'bg-red-100',
    '📡': 'bg-blue-100',
    '🔔': 'bg-yellow-100',
    '🔒': 'bg-indigo-100',
    '🎥': 'bg-teal-100',
    '🔔': 'bg-yellow-100'
  };

  const handleChevronClick = () => {
    datePickerRef.current.setOpen(true);
  };

  const handleRefresh = () => {
    window.location.reload();
  };

  const handleEdit = () => {
    alert("Edit Summary Clicked");
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(0); // Reset to first page on search
  };

  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.sku.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  
  const paginatedProducts = filteredProducts.slice(
    currentPage * productsPerPage,
    (currentPage + 1) * productsPerPage
  );

  const nextPage = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const toggleDropdown = (id) => {
    if (activeDropdown === id) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(id);
    }
  };

  const handleAdd = () => {
    alert('Add product functionality');
    setActiveDropdown(null);
  };

  const handleUpdate = (id) => {
    alert(`Update product with ID: ${id}`);
    setActiveDropdown(null);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setProducts(products.filter(product => product.id !== id));
    }
    setActiveDropdown(null);
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="flex items-center justify-between mb-6">
        <div className="relative">
          <div className="flex items-center border border-gray-300 rounded-lg p-2 bg-white">
            <DatePicker
              selected={selectedDate}
              onChange={(date) => setSelectedDate(date)}
              dateFormat="MMMM d, yyyy"
              className="outline-none w-full"
              ref={datePickerRef}
            />
            <ChevronDown
              className="w-5 h-5 text-gray-500 cursor-pointer"
              onClick={handleChevronClick}
            />
          </div>
        </div>

        <div className="flex gap-4">
          <button onClick={handleRefresh} className="flex items-center gap-2 p-2 border border-gray-300 rounded-lg bg-white">
            <RefreshCw className="w-5 h-5 text-blue-500" /> Refresh
          </button>
          <button onClick={handleEdit} className="flex items-center gap-2 p-2 border border-gray-300 rounded-lg bg-white">
            <Pencil className="w-5 h-5 text-blue-500" /> Edit Summary
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 h-40">
        {stats.map((stat, index) => (
          <div
            key={index}
            className={`bg-gradient-to-r ${stat.color} text-white p-6 rounded-2xl shadow-lg flex flex-col justify-between relative`}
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

      <div className="mt-6 bg-white p-4 rounded-lg shadow-md">
        <div className="flex justify-between items-center p-4 border-b border-gray-400">
          <h2 className="text-lg font-semibold">Products</h2>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <Search className="w-4 h-4 text-gray-500" />
              </div>
              <input 
                type="search" 
                className="block w-full p-2 pl-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500" 
                placeholder="Search" 
                value={searchTerm}
                onChange={handleSearch}
              />
            </div>
            <div className="flex items-center">
              <span className="text-gray-500 text-sm mr-1">
                {filteredProducts.length > 0 
                  ? `${currentPage * productsPerPage + 1}-${Math.min((currentPage + 1) * productsPerPage, filteredProducts.length)}` 
                  : "0"}
              </span>
              <span className="text-gray-500 text-sm">of</span>
              <span className="text-gray-500 text-sm ml-1">{filteredProducts.length}</span>
            </div>
            <div className="flex">
              <button 
                className={`p-1 ${currentPage > 0 ? 'text-gray-600 hover:text-gray-800' : 'text-gray-300 cursor-not-allowed'}`}
                onClick={prevPage}
                disabled={currentPage === 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </button>
              <button 
                className={`p-1 ${currentPage < totalPages - 1 ? 'text-gray-600 hover:text-gray-800' : 'text-gray-300 cursor-not-allowed'}`}
                onClick={nextPage}
                disabled={currentPage >= totalPages - 1}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-left text-gray-500 text-sm">
                <th className="px-6 py-3 font-medium">Name</th>
                <th className="px-6 py-3 font-medium">Date Added</th>
                <th className="px-6 py-3 font-medium">SKU</th>
                <th className="px-6 py-3 font-medium">Price</th>
                <th className="px-6 py-3 font-medium">Purchases</th>
                <th className="px-6 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {paginatedProducts.length > 0 ? (
                paginatedProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className={`w-8 h-8 rounded-md ${iconColors[product.icon] || 'bg-gray-100'} flex items-center justify-center mr-3`}>
                          <span className="text-lg">{product.icon}</span>
                        </div>
                        <span className="font-medium">{product.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-500">{product.date}</td>
                    <td className="px-6 py-4 text-gray-500">{product.sku}</td>
                    <td className="px-6 py-4 text-gray-500">{product.price}</td>
                    <td className="px-6 py-4 text-gray-500">{product.purchases}</td>
                    <td className="px-6 py-4 text-right relative">
                      <button 
                        className="text-gray-400 hover:text-gray-600"
                        onClick={() => toggleDropdown(product.id)}
                      >
                        <EllipsisVertical className="h-5 w-5" />
                      </button>
                      {activeDropdown === product.id && (
                        <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10 border border-gray-200">
                          <div className="py-1">
                            <button 
                              onClick={handleAdd} 
                              className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            >
                              Add Product
                            </button>
                            <button 
                              onClick={() => handleUpdate(product.id)} 
                              className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            >
                              Update
                            </button>
                            <button 
                              onClick={() => handleDelete(product.id)} 
                              className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      )}
                    </td>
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
        </div>
      </div>
    </div>
  );
}