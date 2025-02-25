import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from './Dashboard/Sidebar';
import DashboardOverview from './Dashboard/DashboardOverview';
import Products from './Dashboard/Products';
import Orders from './Dashboard/Orders';
import Customers from './Dashboard/Customers';
import Reports from './Dashboard/Reports';
import Settings from './Dashboard/Settings';

const AdminComponent = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    const isAuthenticated = localStorage.getItem("isAuthenticated");
    if (!isAuthenticated) {
      navigate("/login");
    }
  }, [navigate]);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardOverview />;
      case 'products':
        return <Products />;
      case 'orders':
        return <Orders />;
      case 'customers':
        return <Customers />;
      case 'reports':
        return <Reports />;
      case 'settings':
        return <Settings />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <>
      <div className="bg-white shadow p-4 flex justify-between">
        <h1 className="text-xl font-bold">Admin Dashboard</h1>
        <div className="flex items-center space-x-4">
          <span>Welcome, Admin</span>
          <button
            onClick={() => {
              localStorage.removeItem("isAuthenticated");
              navigate("/login");
            }}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="flex h-screen bg-gray-100">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <div className="flex-1 flex flex-col">
          <main className="p-6 overflow-auto">{renderContent()}</main>
        </div>
      </div>
    </>
  );
};

export default AdminComponent;
