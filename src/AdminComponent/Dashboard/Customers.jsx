import { useEffect, useState } from "react";

export default function CustomerTable() {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 25;

  useEffect(() => {
    fetch("https://lookoutline-backend-pv4l.onrender.com/api/users/user")
      // fetch("http://localhost:4000/api/users/user")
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
      <div className="bg-white p-6 rounded-2xl shadow-lg mb-4">
        <h2 className="text-lg font-bold">Customer Management</h2>
        <p>View and manage your customers.</p>
      </div>
      <div className="max-w-5xl mx-auto bg-white shadow-md rounded-lg p-4">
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
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-200 text-gray-700">
                <th className="p-3 text-left">Customer ID</th>
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Address</th>
                <th className="p-3 text-left">Phone Number</th>
                <th className="p-3 text-left">Orders Count</th>
              </tr>
            </thead>
            <tbody>
              {visibleCustomers.map((customer) => (
                <tr key={customer.id} className="border-b hover:bg-gray-50">
                  <td className="p-3">#{customer.uid}</td>
                  <td className="p-3">
                    {customer.name} {customer.lastName?.lastName || ""}
                  </td>
                  <td className="p-3">{customer.address?.address || "N/A"}</td>
                  <td className="p-3">{customer.phone}</td>
                  <td className="p-3">{customer.orders?.length || 0}</td>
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
            Previous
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
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
