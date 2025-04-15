import { useEffect, useState } from "react";

export default function OrdersTable() {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 25;

  useEffect(() => {
    fetch("https://run.mocky.io/v3/47d8399c-df10-4c68-9940-2b3fa6044a95")
      .then((response) => response.json())
      .then((data) => setOrders(data.carts))
      .catch((error) => console.error("Error fetching orders:", error));
  }, []);

  const filteredOrders = orders.filter((order) =>
    order.id.toString().includes(search) || order.userId.toString().includes(search)
  );

  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
  const visibleOrders = filteredOrders.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="max-w-5xl mx-auto bg-white shadow-md rounded-2xl p-6">
        <div className="mb-4">
          <h2 className="text-2xl font-bold mb-1">Order Management</h2>
          <p className="text-gray-600">View and manage your orders.</p>
        </div>

        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Orders ({filteredOrders.length})</h2>
          <input
            type="text"
            placeholder="Search orders..."
            className="border p-2 rounded"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-200 text-gray-700">
                <th className="p-3 text-left">Order ID</th>
                <th className="p-3 text-left">Customer ID</th>
                <th className="p-3 text-left">Total Products</th>
                <th className="p-3 text-left">Total Amount</th>
                <th className="p-3 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {visibleOrders.map((order) => (
                <tr key={order.id} className="border-b hover:bg-gray-50">
                  <td className="p-3">#{order.id}</td>
                  <td className="p-3">{order.userId}</td>
                  <td className="p-3">{order.totalProducts}</td>
                  <td className="p-3">${order.total}</td>
                  <td className="p-3">
                    <span className={`px-2 py-1 text-sm rounded ${order.status === 'Completed' ? 'bg-green-200 text-green-800' : 'bg-yellow-200 text-yellow-800'}`}>
                      {order.status || 'Pending'}
                    </span>
                  </td>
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
          <span>Page {currentPage} of {totalPages}</span>
          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            className="px-4 py-2 bg-blue-500 text-white rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
