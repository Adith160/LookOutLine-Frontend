export default function DashboardOverview() {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <h2 className="text-lg font-bold">Total Sales</h2>
          <p className="text-2xl">25,000</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <h2 className="text-lg font-bold">Orders</h2>
          <p className="text-2xl">1,230</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <h2 className="text-lg font-bold">Customers</h2>
          <p className="text-2xl">980</p>
        </div>
      </div>
    );
  }
  