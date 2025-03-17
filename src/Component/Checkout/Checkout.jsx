import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../Cart/cartcontext";
import logo from "../../assets/images/logo.png";
import {
  ChevronLeft,
  ShoppingCart,
  Lock,
  CreditCard,
  Smartphone,
  Tag,
  ChevronRight,
  Check,
} from "lucide-react";

function Checkout() {
  const navigate = useNavigate();
  const { cartItems } = useCart();
  const [currentStep, setCurrentStep] = useState(1);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const newTotal = cartItems.reduce(
      (sum, item) => sum + item.price * item.stockQuantity,
      0
    );
    setTotal(newTotal);
  }, [cartItems]);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    company: "",
    address: "",
    apartment: "",
    city: "",
    state: "",
    zipCode: "",
    email: "",
    phone: "",
    useAsBilling: true,
    getAlerts: false,
    // Payment related fields
    cardNumber: "",
    cardName: "",
    expiryDate: "",
    cvv: "",
    upiId: "",
    couponCode: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("credit-card");
  const [hasAddress, setHasAddress] = useState(false);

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

  const handlePrevStep = () => {
    setCurrentStep((prev) => prev - 1);
    window.scrollTo(0, 0);
  };

  const handleSaveAddress = () => {
    console.log("Saving address:", formData);
    setHasAddress(true);
    window.scrollTo(0, 0);
  };

  const handleAddNewAddress = () => {
    setFormData({
      firstName: "",
      lastName: "",
      company: "",
      address: "",
      apartment: "",
      city: "",
      zipCode: "",
      useAsBilling: false,
    });
    console.log("Ready to add a new address");
    setHasAddress(false);
    window.scrollTo(0, 0);
  };

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
    // Here you would typically make an API call to process the order
    setTimeout(() => {
      navigate("/order-confirmation");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              className="flex items-center text-blue-600 hover:text-blue-800"
              onClick={() => {
                if (currentStep === 1) {
                  navigate("/cart");
                } else {
                  handlePrevStep();
                }
              }}
            >
              <ChevronLeft className="w-5 h-5" />
              <span className="ml-1">
                {currentStep === 1 ? "Back To Cart" : "Previous Step"}
              </span>
            </button>
            <img src={logo} alt="Logo" className="h-15" />
          </div>
        </div>
      </header>

      {/* Progress Steps */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-center items-center mb-12">
          <div className="flex items-center">
            <div
              className={`${
                currentStep === 1
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-700"
              } w-8 h-8 rounded-full flex items-center justify-center`}
            >
              1
            </div>
            <div className="text-sm ml-2">
              Shipping <br />
              Details
            </div>
          </div>
          <div className="w-24 h-[2px] mx-4 bg-gray-300"></div>
          <div className="flex items-center">
            <div
              className={`${
                currentStep === 2
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-700"
              } w-8 h-8 rounded-full flex items-center justify-center`}
            >
              2
            </div>
            <div className="text-sm ml-2">
              Savings &<br />
              Payment
            </div>
          </div>
          <div className="w-24 h-[2px] mx-4 bg-gray-300"></div>
          <div className="flex items-center">
            <div
              className={`${
                currentStep === 3
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-700"
              } w-8 h-8 rounded-full flex items-center justify-center`}
            >
              3
            </div>
            <div className="text-sm ml-2">
              Order
              <br />
              Review
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2">
            {currentStep === 1 ? (
              <>
                {/* Delivery Address */}
                <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
                  <h2 className="text-xl font-semibold mb-4">
                    Delivery Address
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        First Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        required
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Last Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700">
                        Company Name (Optional)
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700">
                        Street Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700">
                        Apt/Suite/Floor (Optional)
                      </label>
                      <input
                        type="text"
                        name="apartment"
                        value={formData.apartment}
                        onChange={handleInputChange}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        City <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        ZIP Code <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="zipCode"
                        value={formData.zipCode}
                        onChange={handleInputChange}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                  <div className="mt-4">
                    <label className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        name="useAsBilling"
                        checked={formData.useAsBilling}
                        onChange={handleInputChange}
                        className="rounded text-blue-600"
                      />
                      <span>Use as billing address</span>
                    </label>
                  </div>
                  <div className="mt-6 flex space-x-4">
                    <button
                      type="button"
                      onClick={handleSaveAddress}
                      className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition"
                    >
                      Save Address
                    </button>

                    {hasAddress && (
                      <button
                        type="button"
                        onClick={handleAddNewAddress}
                        className="bg-gray-200 text-gray-800 px-6 py-2 rounded-md hover:bg-gray-300 transition"
                      >
                        Add New Address
                      </button>
                    )}
                  </div>
                </div>

                {/* Contact Info */}
                <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
                  <h2 className="text-xl font-semibold mb-4">Contact Info</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Email for Order Tracking{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Phone for Delivery Contact{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                  <div className="mt-4">
                    <div className="flex items-center space-x-2 text-sm text-gray-600 mb-3">
                      <Lock className="w-4 h-4" />
                      <span>
                        Your privacy is important to us. We'll only contact you
                        if there's an issue with your order.
                      </span>
                    </div>
                    <label className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        name="getAlerts"
                        checked={formData.getAlerts}
                        onChange={handleInputChange}
                        className="rounded text-blue-600"
                      />
                      <span>Get text alerts for your order on your mobile</span>
                    </label>
                  </div>
                </div>
              </>
            ) : currentStep === 2 ? (
              <>
                {/* Payment Section */}
                <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
                  <h2 className="text-xl font-semibold mb-6">Payment Method</h2>
                  <div className="space-y-4">
                    <div className="flex space-x-4 mb-6">
                      <button
                        className={`flex-1 py-4 px-6 rounded-lg border-2 ${
                          paymentMethod === "credit-card"
                            ? "border-blue-600 bg-blue-50"
                            : "border-gray-200"
                        } transition-colors`}
                        onClick={() => setPaymentMethod("credit-card")}
                      >
                        <div className="flex items-center justify-center">
                          <CreditCard className="w-6 h-6 mr-2" />
                          <span className="font-medium">Credit Card</span>
                        </div>
                      </button>
                      <button
                        className={`flex-1 py-4 px-6 rounded-lg border-2 ${
                          paymentMethod === "upi"
                            ? "border-blue-600 bg-blue-50"
                            : "border-gray-200"
                        } transition-colors`}
                        onClick={() => setPaymentMethod("upi")}
                      >
                        <div className="flex items-center justify-center">
                          <Smartphone className="w-6 h-6 mr-2" />
                          <span className="font-medium">UPI</span>
                        </div>
                      </button>
                    </div>

                    {paymentMethod === "credit-card" ? (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Card Number <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            name="cardNumber"
                            value={formData.cardNumber}
                            onChange={handleInputChange}
                            placeholder="1234 5678 9012 3456"
                            className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Name on Card <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            name="cardName"
                            value={formData.cardName}
                            onChange={handleInputChange}
                            className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Expiry Date{" "}
                              <span className="text-red-500">*</span>
                            </label>
                            <input
                              type="text"
                              name="expiryDate"
                              value={formData.expiryDate}
                              onChange={handleInputChange}
                              placeholder="MM/YY"
                              className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              CVV <span className="text-red-500">*</span>
                            </label>
                            <input
                              type="text"
                              name="cvv"
                              value={formData.cvv}
                              onChange={handleInputChange}
                              placeholder="123"
                              className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                            />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          UPI ID <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="upiId"
                          value={formData.upiId}
                          onChange={handleInputChange}
                          placeholder="username@upi"
                          className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Coupon Section */}
                <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
                  <h2 className="text-xl font-semibold mb-4">Apply Coupon</h2>
                  <div className="flex space-x-2">
                    <div className="flex-1">
                      <div className="flex items-center border rounded-lg px-3 focus-within:ring-2 focus-within:ring-blue-500">
                        <Tag className="w-5 h-5 text-gray-400" />
                        <input
                          type="text"
                          name="couponCode"
                          value={formData.couponCode}
                          onChange={handleInputChange}
                          placeholder="Enter coupon code"
                          className="flex-1 py-2 px-2 border-0 focus:ring-0 focus:outline-none"
                        />
                      </div>
                    </div>
                    <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                      Apply
                    </button>
                  </div>
                </div>
              </>
            ) : (
              // Order Review Section (Step 3)
              <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
                <h2 className="text-xl font-semibold mb-6">Order Review</h2>

                {/* Cart Items */}
                <div className="space-y-4 mb-6">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center space-x-4 border-b pb-4"
                    >
                      <img
                        src={item.images[0]}
                        alt={item.name}
                        className="w-20 h-20 object-cover rounded"
                      />
                      <div className="flex-1">
                        <h3 className="font-medium">{item.name}</h3>
                        <p className="text-gray-600">
                          Quantity: {item.quantity}
                        </p>
                        <p className="text-blue-600 font-medium">
                          ₹{item.price}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Shipping Address */}
                <div className="mb-6">
                  <h3 className="font-medium mb-2">Shipping Address</h3>
                  <p className="text-gray-600">
                    {formData.firstName} {formData.lastName}
                    <br />
                    {formData.address}
                    {formData.apartment ? `, ${formData.apartment}` : ""}
                    <br />
                    {formData.city}, {formData.zipCode}
                  </p>
                </div>

                {/* Payment Method */}
                <div className="mb-6">
                  <h3 className="font-medium mb-2">Payment Method</h3>
                  <p className="text-gray-600">
                    {paymentMethod === "credit-card"
                      ? `Credit Card ending in ${formData.cardNumber.slice(-4)}`
                      : `UPI ID: ${formData.upiId}`}
                  </p>
                </div>

                {orderPlaced ? (
                  <div className="text-center p-4">
                    <div className="flex items-center justify-center text-green-500 mb-2">
                      <Check className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-medium text-green-600">
                      Order Placed Successfully!
                    </h3>
                    <p className="text-gray-600 mt-2">
                      Redirecting to order confirmation...
                    </p>
                  </div>
                ) : (
                  <button
                    onClick={handlePlaceOrder}
                    className="w-full bg-blue-600 text-white py-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
                  >
                    Place Order
                  </button>
                )}
              </div>
            )}

            {currentStep < 3 && (
              <button
                onClick={handleNextStep}
                className="w-full bg-blue-600 text-white py-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
              >
                {currentStep === 1
                  ? "Proceed to Savings & Payments"
                  : "Proceed to Order Review"}
                <ChevronRight className="w-5 h-5 ml-2" />
              </button>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center text-blue-600">
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  <span>{cartItems.length} Item(s) in Cart</span>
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
