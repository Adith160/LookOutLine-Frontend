import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "./cartcontext";
import { useAuth } from "../Login/AuthContext";
import { Trash2 } from 'lucide-react';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity } = useCart();
  const { isLoggedIn } = useAuth();
  const [total, setTotal] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const newTotal = cartItems.reduce(
      (sum, item) => sum + item.price * item.stockQuantity,
      0
    );
    setTotal(newTotal);
  }, [cartItems]);

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity < 1) return;
    updateQuantity(productId, newQuantity);
  };

  const handleCheckout = () => {
    if (!isLoggedIn) {
      navigate("/login");
    } else {
      navigate("/checkout");
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[60vh] bg-gray-100 flex flex-col items-center justify-center p-4">
        <div className="bg-white p-8 rounded-lg shadow-md text-center">
          <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
          <p className="text-gray-600 mb-4">
            Add some Products to your cart to continue
          </p>
          <button
            onClick={() => navigate("/product")}
            className="bg-blue-800 text-white px-6 py-2 rounded-lg hover:bg-blue-800"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="rounded-lg shadow-md p-6 mb-4"
              >
                <div className="flex items-center">
                  <img
                    src={item.imageUrls[0]}
                    alt={item.productName}
                    className="w-24 h-24 object-cover rounded-lg border border-black"
                  />
                  <div className="ml-6 flex-1">
                    <h3 className="text-lg font-semibold">
                      {item.productName}
                    </h3>
                    <p className="text-gray-600">₹{item.price}</p>
                    <div className="flex items-center mt-2">
                      <button
                        className="px-2 py-1 border rounded"
                        onClick={() =>
                          handleQuantityChange(item.id, item.stockQuantity - 1)
                        }
                      >
                        -
                      </button>
                      <span className="mx-4">{item.stockQuantity}</span>
                      <button
                        className="px-2 py-1 border rounded"
                        onClick={() =>
                          handleQuantityChange(item.id, item.stockQuantity + 1)
                        }
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 h-fit">
            <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
            <div className="flex justify-between mb-2">
              <span>Subtotal</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <hr className="my-4" />
            <div className="flex justify-between mb-4">
              <span className="font-semibold">Total</span>
              <span className="font-semibold">₹{total.toFixed(2)}</span>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full bg-blue-800 text-white py-2 rounded-lg hover:bg-blue-800"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
