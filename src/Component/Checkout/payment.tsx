import React from 'react';
import { CreditCard, Smartphone, Tag } from 'lucide-react';

interface PaymentProps {
  formData: any;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  paymentMethod: string;
  setPaymentMethod: (method: string) => void;
}

function Payment({
  formData,
  handleInputChange,
  paymentMethod,
  setPaymentMethod,
}: PaymentProps) {
  return (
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
                    Expiry Date <span className="text-red-500">*</span>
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
  );
}

export default Payment;