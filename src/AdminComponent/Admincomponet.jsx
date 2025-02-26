import { useState , useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from './Dashboard/Sidebar';
import DashboardOverview from './Dashboard/DashboardOverview';
import Products from './Dashboard/Products';
import Orders from './Dashboard/Orders';
import Customers from './Dashboard/Customers';
import Reports from './Dashboard/Reports';
import Settings from './Dashboard/Settings';
import { useAuth } from "../Component/Login/AuthContext";
import { Bell , User ,ChevronDown, RefreshCcw } from "lucide-react";


const AdminComponent = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const { role, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [timeAgo, setTimeAgo] = useState("Just now");

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const diffInMinutes = Math.floor((now - lastUpdated) / 60000);
      if (diffInMinutes < 1) {
        setTimeAgo("Just now");
      } else if (diffInMinutes < 60) {
        setTimeAgo(`${diffInMinutes} minutes ago`);
      } else {
        setTimeAgo(`${Math.floor(diffInMinutes / 60)} hours ago`);
      }
    }, 60000);
    return () => clearInterval(interval);
  }, [lastUpdated]);


  const handleLogout = () => {
    logout();
    navigate("/login");
  };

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
      <div className="flex min-h-screen bg-gray-100"> 
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 p-6">
      <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-normal">Overview</h1>
          <div className="flex items-center space-x-4">          
          <Bell className="text-gray-600"/>
            <div className="w-8 h-8 bg-gray-300 rounded-full flex 
            justify-items-center justify-center">
            <User />
            </div>
            <span className="flex justify-center justify-items-center m-0 cursor-pointer"
              onClick={() => setIsOpen(!isOpen)}>
              {role ? `${role}` : "No Role"}
              <ChevronDown />
            </span>
               {isOpen && (
                 <div className="absolute top-15 right-6 bg-white border border-gray-200 rounded-lg shadow-lg">
                   <ul className="py-2 text-gray-700">
                     <li>
                       <span onClick={handleLogout} className="px-4 py-2 cursor-pointer">Logout</span>
                     </li>
                   </ul>
                 </div>
               )}
          </div>
        </div>
        <span className="mb-4 text-gray-500 text-sm flex gap-1 justify-items-center">
        <RefreshCcw className="w-4"/>Last updated: {timeAgo}</span>
        <hr className="text-gray-300"/>
        <div className="flex-1 flex flex-col">
        {/* <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-normal">Overview</h1>
          <div className="flex items-center space-x-4">          
          <Bell className="text-gray-600"/>
            <div className="w-8 h-8 bg-gray-300 rounded-full flex 
            justify-items-center justify-center">
            <User />
            </div>
          </div>
        </div> */}
          <div className="overflow-auto">{renderContent()}</div>
        </div>
        </main>
      </div>
    </>
  );
};

export default AdminComponent;