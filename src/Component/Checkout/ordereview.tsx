import React from 'react';
import { useNavigate } from 'react-router-dom'; // ⬅️ Add this
import { Check } from 'lucide-react';

interface OrderReviewProps {
  cartItems: any[];
  formData: any;
  paymentMethod: string;
  orderPlaced: boolean;
  handlePlaceOrder: () => void;
}

function OrderReview({
  cartItems,
  formData,
  paymentMethod,
  orderPlaced,
  handlePlaceOrder,
}: OrderReviewProps) {
  const navigate = useNavigate(); // ⬅️ Initialize navigation

  const handleClick = () => {
    handlePlaceOrder();              // Call the parent-provided function
    setTimeout(() => {
      navigate('/my-orders');        // Navigate after short delay (simulate confirmation screen)
    }, 2000); // 2s delay for user to see the success message
  };

  return (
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
  src={item.imageUrls?.[0] || "/fallback-image.png"}
  alt={item.name}
  className="w-20 h-20 object-cover rounded"
/>

            <div className="flex-1">
              <h3 className="font-medium">{item.name}</h3>
              <p className="text-gray-600">Quantity: {item.quantity}</p>
              <p className="text-blue-600 font-medium">₹{item.price}</p>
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
          {formData.apartment ? `, ${formData.apartment}` : ''}
          <br />
          {formData.city}, {formData.zipCode}
        </p>
      </div>

      {/* Payment Method */}
      <div className="mb-6">
        <h3 className="font-medium mb-2">Payment Method</h3>
        <p className="text-gray-600">
          {paymentMethod === 'credit-card'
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
          onClick={handleClick}
          className="w-full bg-blue-600 text-white py-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
        >
          Place Order
        </button>
      )}
    </div>
  );
}

export default OrderReview;
