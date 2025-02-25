export default function Sidebar({ setActiveTab ,activeTab }) {
    const tabs = ['dashboard', 'products', 'orders', 'customers', 'Vendor', 'reports', 'settings'];
  
    return (
      <div className="w-64 bg-white shadow-lg h-screen">
        <nav className="p-4">
          <ul>
            {tabs.map(tab => (
              <li
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex items-center p-2 mb-2 w-full rounded-lg cursor-pointer capitalize transition 
                duration-300 text-left ${
                activeTab === tab ? "bg-blue-500 text-white" : "hover:bg-gray-200"
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    );
  }
  
