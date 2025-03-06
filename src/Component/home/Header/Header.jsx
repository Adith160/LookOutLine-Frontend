import React from "react";
import logo from '../../../assets/images/logo.png';
import { Link } from "react-router-dom";
import { menuItems } from '../../../MockData/data';
import { ShoppingCart, Search, PhoneCall, Menu, X } from "lucide-react";
import { useCart } from '../../Cart/cartcontext';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);
    const { cartItems } = useCart();

    const toggleMenu = () => {
       setIsMenuOpen(!isMenuOpen);
    };

   return (
    <div className="w-full sticky top-0 z-9999">
            <nav className="h-full px-1 mx-auto relative max-w-container">
            <div className="h-full bg-white flex items-center mx-auto max-w-7xl sm:px-4 lg:px-10 rounded-[1vw] shadow-[0_2px_10px_rgba(0,0,0,0.25)]">
               <Link to="/" className="w-full lg:w-auto">
                <div>
                <img src={logo} alt="Look out Line Logo" className="w-32"/>
                </div>
                </Link>
                <div className="items-start hidden grow lg:flex ">
                  <ul className="inline-flex space-x-6 mx-auto">
                     {menuItems.map((item) => (
                        <li key={item.id}>
                           <Link
                              to={item.link}
                              className="text-sm font-semibold capitalize text-gray-800 transition-all ease-in-out duration-400 hover:text-yellow">
                              {item.title}
                           </Link>
                        </li>
                     ))}
                  </ul>
               </div>
               <div className="flex pr-4 space-x-2">
                <div className="hidden lg:block shopping">
               <Link to={"/"} className="flex">
                     <PhoneCall className="w-8 h-8 py-2 mr-2 bg-blue-800 rounded-full text-white"/>
                     <span className="flex justify-center items-center text-sm font-semibold">+91 8088001088</span>
                  </Link>
                  </div>
                  <Link to={"/cart"} className="shopping">
                     <Search className="w-8 h-8 py-2"/>
                  </Link>
                  <Link to={"/cart"} className="shopping relative">
                     <ShoppingCart className="w-8 h-9 py-2"/>
                     <span className="w-5 h-5 py-2 bg-blue-800 rounded-full text-white absolute top-0
                     ml-4 flex items-center justify-center text-[1.5vh] ">
  {cartItems.length}
</span>

                  </Link>
               </div>         
               <div className="mr-2">
                  <Link to='/login'>
                     <button
                        type="button"
                        className="cursor-pointer w-full px-3 py-2 text-sm font-semibold text-white rounded-md shadow-sm bg-blue-800 hover:bg-blue-600 hover:text-white ">
                        login
                     </button>
                  </Link>
               </div>
               {/* Mobile Screen */}
               <div className="lg:hidden mr-4">
                  <Menu
                     onClick={toggleMenu}
                     className="w-6 h-6 cursor-pointer"
                  />
               </div>
               {isMenuOpen && (
                  <div className="absolute inset-x-0 top-16 z-9999 p-2 transition origin-top-right transform lg:hidden">
                     <div className="bg-white divide-y-2 rounded-lg shadow-lg divide-gray-50  ring-opacity-5">
                        <div className="px-5 pt-5 pb-6">
                           <div className="flex items-center justify-between">
                              <div className="absolute right-10 top-3">
                                 <button
                                    type="button"
                                    onClick={toggleMenu}
                                    className="inline-flex items-center justify-center p-2 text-gray-400 rounded-md hover:bg-gray-100 hover:text-gray-500 ">
                                    <span className="sr-only">Close menu</span>
                                    <X className="w-6 h-6" aria-hidden="true" />
                                 </button>
                              </div>
                           </div>
                           <div className="mt-6">
                              <nav className="grid gap-y-4">
                                 {menuItems.map((item) => (
                                    <Link
                                       key={item.id}
                                       to={item.link}
                                       className="flex items-center p-3 -m-3 text-sm font-semibold capitalize  rounded-md hover:bg-gray-50">
                                       <span className="ml-3 text-base font-medium text-gray-900">
                                          {item.title}
                                       </span>
                                    </Link>
                                 ))}
                              </nav>
                           </div>
                        </div>
                     </div>
                  </div>
               )}
                </div>
                </nav>
            </div>
   );
};

export default Navbar;