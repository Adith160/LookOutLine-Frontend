import './App.css';
import { Routes, Route } from "react-router-dom";
import Header from './Component/home/Header/Header';
import Home from './Pages/Home/Home';
import Productpage from './Pages/ProductPage/Productpage';
import Productdetails from './Component/home/Products/Productdetails';
import Footer from './Component/home/Footer/Footer';
import Service from './Component/Service/Service';
import About from './Component/About/About';
import Cancel from './Component/Cancellation/Cancel';
import Login from './Component/Login/Login';
import Signup from './Component/Signup/Signup';
import Cart from './Component/Cart/Cart';

function App() {

  return (
    <div>
      <Header/>
      {/* ------Links------------ */}
      <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/product" element={<Productpage />} />
      <Route path="/product/:id" element={<Productdetails />} />
      <Route path="/service" element={<Service />} />
      <Route path="/about" element={<About />} />
      <Route path="/cancel" element={<Cancel />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      </Routes>  
         {/*---------------------  */}         
      <Footer/>
    </div>
  )
}

export default App
