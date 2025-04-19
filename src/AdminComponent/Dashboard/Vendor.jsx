import { useEffect, useState } from "react";
import { ChevronsLeft, ChevronsRight } from 'lucide-react';

export default function VendorTable() {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const [vendors, setVendors] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 25;

  useEffect(() => {
    fetch(`${backendUrl}/api/users/vendor`)
      .then((response) => response.json())
      .then((data) => setVendors(data))
      .catch((error) => console.error("Error fetching vendors:", error));
  }, [backendUrl]);

  const filteredVendors = vendors.filter(
    (vendor) =>
      vendor.uid.toString().includes(search) ||
      vendor.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredVendors.length / itemsPerPage);
  const visibleVendors = filteredVendors.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="max-w-8xl  bg-white shadow-md rounded-2xl p-6">
        <div className="mb-4">
        <h2 className="text-lg font-bold">Vendor Management</h2>
        <p>View and manage your vendors.</p>
      </div>
      <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">
            Vendors ({filteredVendors.length})
          </h2>
          <input
            type="text"
            placeholder="Search vendors..."
            className="border p-2 rounded"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-left text-gray-500 text-sm border-b">
                <th className="px-6 py-3 font-medium">Vendor ID</th>
                <th className="px-6 py-3 font-medium">Name</th>
                <th className="px-6 py-3 font-medium">Company</th>
                <th className="px-6 py-3 font-medium">Phone Number</th>
                <th className="px-6 py-3 font-medium">Total Products</th>
              </tr>
            </thead>
            <tbody>
              {visibleVendors.map((vendor) => (
                <tr key={vendor.uid} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-4 text-gray-500">#{vendor.uid}</td>
                  <td className="px-6 py-4 text-gray-500">
                    {vendor.name} {vendor.lastName?.lastName || ""}
                  </td>
                  <td className="px-6 py-4 text-gray-500">{vendor.company?.name || "N/A"}</td>
                  <td className="px-6 py-4 text-gray-500">{vendor.phone}</td>
                  <td className="px-6 py-4 text-gray-500">{vendor.totalProducts || 0}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex justify-between items-center mt-4">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            className="px-4 py-2 bg-blue-500 text-white rounded disabled:opacity-50"
          >
            <ChevronsLeft/>
          </button>
          <span>
            Page {currentPage} of {totalPages}
          </span>
          <button
            disabled={currentPage === totalPages}
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            className="px-4 py-2 bg-blue-500 text-white rounded disabled:opacity-50"
          >
            <ChevronsRight/>
          </button>
        </div>
      </div>
    </div>
  );
}
