import { useEffect, useState } from "react";
import { ChevronsLeft, ChevronsRight } from 'lucide-react';

export default function CustomerTable() {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 25;
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  useEffect(() => {
    fetch(`${backendUrl}/api/users/user`)
      .then((response) => response.json())
      .then((data) => setCustomers(data))
      .catch((error) => console.error("Error fetching customers:", error));
  }, []);

  const filteredCustomers = customers.filter(
    (customer) =>
      customer.uid.toString().includes(search) ||
      customer.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredCustomers.length / itemsPerPage);
  const visibleCustomers = filteredCustomers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
    <div className="max-w-8xl bg-white shadow-md rounded-2xl p-6">
      <div className="mb-4">
        <h2 className="text-lg font-bold">Customer Management</h2>
        <p>View and manage your customers.</p>
      </div>
      <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">
            Customers ({filteredCustomers.length})
          </h2>
          <input
            type="text"
            placeholder="Search customers..."
            className="border p-2 rounded"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-left text-gray-500 text-sm border-b">
                <th className="px-6 py-3 font-medium">Customer ID</th>
                <th className="px-6 py-3 font-medium">Name</th>
                <th className="px-6 py-3 font-medium">Address</th>
                <th className="px-6 py-3 font-medium">Phone Number</th>
                <th className="px-6 py-3 font-medium">Orders Count</th>
              </tr>
            </thead>
            <tbody>
              {visibleCustomers.map((customer) => (
                <tr key={customer.id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-4 text-gray-500">#{customer.uid}</td>
                  <td className="px-6 py-4 text-gray-500">
                    {customer.name} {customer.lastName?.lastName || ""}
                  </td>
                  <td className="px-6 py-4 text-gray-500">{customer.address?.address || "N/A"}</td>
                  <td className="px-6 py-4 text-gray-500">{customer.phone}</td>
                  <td className="px-6 py-4 text-gray-500">{customer.orders?.length || 0}</td>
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
