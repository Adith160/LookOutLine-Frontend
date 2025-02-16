import { React , useState } from 'react'

const Cart = () => {
  const [cart, setCart] = useState([]);
  
  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const totalPrice = cart.reduce((total, item) => total + item.price, 0);

  return (
    <div>
        <h2 className="text-xl font-bold mt-6">Shopping Cart</h2>
      <div className="space-y-2 mt-2">
        {cart.length > 0 ? (
          cart.map((item) => (
            <div key={item.id} className="flex justify-between p-4 bg-gray-200 rounded-lg">
              <span>{item.name} - ${item.price}</span>
              <button
                onClick={() => removeFromCart(item.id)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Remove
              </button>
            </div>
          ))
        ) : (
          <p className="text-gray-500">Cart is empty</p>
        )}
      </div>
      <h3 className="mt-4 text-lg font-semibold">Total: ${totalPrice}</h3>
    </div>
  )
}

export default Cart