import './App.css';
import { Routes, Route } from "react-router-dom";
import Service from './Component/Service/Service';
import Home from './Component/Home/Home';
import Product from './Component/Product/Product';
import About from './Component/About/About';
import Loginpage from './Component/Admin/Loginpage/Loginpage';
import Signup from './Component/Admin/Signupage/Signup';
import Cancelpage from './Component/Cancellation/Cancelpage';

function App() {

  return (
    <div>
      <Routes>
      <Route path="/" element={<Home />} />
       <Route path="/service" element={<Service />} />
       <Route path="/product" element={<Product />} />
       <Route path="/about" element={<About />} />
       <Route path="/login" element={<Loginpage />} />
       <Route path="/signup" element={<Signup />} />
       <Route path="/cancel" element={<Cancelpage />} />
      </Routes>
    </div>
  )
}

export default App
