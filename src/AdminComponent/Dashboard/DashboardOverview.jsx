import { ArrowUp  , ArrowDown , EllipsisVertical } from 'lucide-react';

const stats = [
  { label: "Subscribers", value: "12k", change: "100", up: true, color: "from-purple-500 to-purple-300" },
  { label: "Orders", value: "50k", change: "10k", up: true, color: "from-blue-500 to-blue-300" },
  { label: "Inquiries", value: "10", change: "5", up: false, color: "from-red-500 to-red-300" },
  { label: "Revenue", value: "108k", change: "50k", up: true, color: "from-pink-500 to-pink-300" },
];


export default function DashboardOverview() {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 py-6">
      {stats.map((stat, index) => (
        <div
          key={index}
          className={`bg-gradient-to-r ${stat.color} text-white p-6 h-[20vh] rounded-2xl shadow-lg flex flex-col 
          justify-between relative`}
        >
          <div className="text-3xl font-bold">{stat.value}</div>
          <div className="text-sm">{stat.label}</div>
          <div className="absolute top-2 right-2 bg-white text-gray-800 px-2 py-1 text-xs rounded-full 
          flex items-center gap-1 shadow-sm">
            {stat.change}
            {stat.up ? <ArrowUp className="w-4 h-4 text-green-500" /> 
            : <ArrowDown className="w-4 h-4 text-red-500" />}
          </div>
        </div>
      ))}

<div className="mt-6 bg-white p-4 rounded-lg shadow-md w-[100vh]">
          <h2 className="text-lg font-semibold mb-4">Products</h2>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b">
                <th className="p-2">Name</th>
                <th className="p-2">Date Added</th>
                <th className="p-2">SKU</th>
                <th className="p-2">Price</th>
                <th className="p-2">Purchases</th>
                <th className="p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: "CCTV", date: "Dec 19, 2024", sku: "PDH88801", price: "$30.00", purchases: 88 },
                { name: "DVR", date: "Nov 8, 2024", sku: "WUK68581", price: "$8.00", purchases: 68 },
                { name: "Cables", date: "Nov 1, 2024", sku: "IUK167281", price: "$8.00", purchases: 53 },
                { name: "E-commerce", date: "Mar 6, 2024", sku: "EWT81201", price: "$10.00", purchases: 48 },
                { name: "Wireframing Kit", date: "Feb 18, 2024", sku: "WKP98165", price: "$8.00", purchases: 51 },
              ].map((product, index) => (
                <tr key={index} className="border-b">
                  <td className="p-2">{product.name}</td>
                  <td className="p-2">{product.date}</td>
                  <td className="p-2">{product.sku}</td>
                  <td className="p-2">{product.price}</td>
                  <td className="p-2">{product.purchases}</td>
                  <td className="p-2"><EllipsisVertical /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
    </div>
    );
  }
  