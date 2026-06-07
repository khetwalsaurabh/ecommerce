import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "../components/redux/cartSlice";

const Cart = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  // 🔍 Debug log
  console.log("🛒 Cart Items from Redux:", cartItems);

  const getTotalPrice = () => {
    return cartItems.reduce((acc, item) => acc + parseInt(item.price), 0);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="space-y-4">
          {cartItems.map((item) => (
            <div
              key={item._id}
              className="flex items-center justify-between border-b pb-4"
            >
              <div className="flex items-center gap-4">
                <img
                  src={`http://localhost:3000/${item.image1?.replace(/\\/g, "/")}`}
                  alt={item.name}
                  className="w-20 h-20 object-contain bg-gray-100 rounded"
                />
                <div>
                  <h2 className="font-semibold text-lg">{item.name}</h2>
                  <p className="text-gray-500 text-sm">{item.material}</p>
                </div>
              </div>
              <div className="flex items-center gap-8">
                <span className="font-bold text-xl">₹{item.price}</span>
                <button
                  onClick={() => dispatch(removeFromCart(item._id))}
                  className="text-red-500 hover:underline"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div className="text-right mt-6">
            <h2 className="text-2xl font-bold">Total: ₹{getTotalPrice()}</h2>
            <button className="mt-4 bg-black text-white px-6 py-3 rounded-full hover:bg-gray-800">
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
