import React, { useState, useEffect } from "react";
import { ShoppingCart, ChevronRight } from "lucide-react";
import ShippingAddress from "../Checkout/shipping";
import Payment from "../Checkout/payment";
import OrderReview from "./ordereview";
import { useCart } from "../Cart/cartcontext";

function Checkout() {
  const { cartItems } = useCart();
  const [currentStep, setCurrentStep] = useState(1);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [total, setTotal] = useState(0);
  const [hasAddress, setHasAddress] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("credit-card");

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    company: "",
    address: "",
    apartment: "",
    city: "",
    zipCode: "",
    email: "",
    phone: "",
    useAsBilling: true,
    getAlerts: false,
    cardNumber: "",
    cardName: "",
    expiryDate: "",
    cvv: "",
    upiId: "",
    couponCode: "",
  });

  useEffect(() => {
    const newTotal = cartItems.reduce((sum, item) => {
      const price = parseFloat(item.price) || 0;
      const quantity = parseFloat(item.stockQuantity) || 0;
      return sum + price * quantity;
    }, 0);
    setTotal(newTotal);
  }, [cartItems]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleNextStep = () => {
    if (currentStep < 3) {
      setCurrentStep((prev) => prev + 1);
      window.scrollTo(0, 0);
    }
  };

  const handleSaveAddress = () => {
    setHasAddress(true);
  };

  const handleAddNewAddress = () => {
    setFormData({
      ...formData,
      firstName: "",
      lastName: "",
      company: "",
      address: "",
      apartment: "",
      city: "",
      zipCode: "",
      useAsBilling: false,
    });
    setHasAddress(false);
  };

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
    setTimeout(() => {
      alert("Order placed successfully!");
      setOrderPlaced(false);
      setCurrentStep(1);
      setFormData({
        firstName: "",
        lastName: "",
        company: "",
        address: "",
        apartment: "",
        city: "",
        zipCode: "",
        email: "",
        phone: "",
        useAsBilling: true,
        getAlerts: false,
        cardNumber: "",
        cardName: "",
        expiryDate: "",
        cvv: "",
        upiId: "",
        couponCode: "",
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Progress Steps */}
        <div className="flex justify-center items-center mb-12">
          {["Shipping Details", "Savings & Payment", "Order Review"].map(
            (step, i) => (
              <React.Fragment key={i}>
                {i > 0 && <div className="w-24 h-[2px] mx-4 bg-gray-300"></div>}
                <div className="flex items-center">
                  <div
                    className={`${
                      currentStep === i + 1
                        ? "bg-blue-600 text-white"
                        : "bg-gray-200 text-gray-700"
                    } w-8 h-8 rounded-full flex items-center justify-center`}
                  >
                    {i + 1}
                  </div>
                  <div className="text-sm ml-2 text-center">{step}</div>
                </div>
              </React.Fragment>
            )
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {currentStep === 1 ? (
              <ShippingAddress
                formData={formData}
                handleInputChange={handleInputChange}
                handleSaveAddress={handleSaveAddress}
                handleAddNewAddress={handleAddNewAddress}
                hasAddress={hasAddress}
              />
            ) : currentStep === 2 ? (
              <Payment
                formData={formData}
                handleInputChange={handleInputChange}
                paymentMethod={paymentMethod}
                setPaymentMethod={setPaymentMethod}
              />
            ) : (
              <OrderReview
                cartItems={cartItems}
                formData={formData}
                paymentMethod={paymentMethod}
                orderPlaced={orderPlaced}
                handlePlaceOrder={handlePlaceOrder}
                total={total}
              />
            )}

            {currentStep < 3 && (
              <button
                onClick={handleNextStep}
                className="w-full bg-blue-600 text-white py-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center mt-6"
              >
                {currentStep === 1
                  ? "Proceed to Savings & Payments"
                  : "Proceed to Order Review"}
                <ChevronRight className="w-5 h-5 ml-2" />
              </button>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center text-blue-600">
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  <span>{cartItems.length} Items in Cart</span>
                </div>
                <button className="text-blue-600 hover:text-blue-800">
                  Details
                </button>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Order Subtotal</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span>Free</span>
                </div>
                <div className="flex justify-between text-lg font-semibold">
                  <span>Total</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;