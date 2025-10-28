import React from "react";
import { Trash2 } from "lucide-react";
import { useCartStore } from "../store/cartStore";
import { Link, useNavigate } from "react-router-dom";

export default function CartPage() {
  const { cart, increaseQuantity, decreaseQuantity, removeFromCart ,clearCart} = useCartStore();
  const navigate = useNavigate()

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0) {
     return (
       <div className="flex flex-col items-center justify-center h-[70vh]">
         <h2 className="text-2xl font-semibold text-gray-600 mb-4">
           Your cart is empty 🛒
       </h2>
      <p className="text-gray-500">Browse products and add them to your cart!</p>
  </div>
  
  )}

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-10 border-b pb-4">
        Shopping Cart
      </h1>

      <div className="bg-white shadow-md rounded-2xl overflow-hidden">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex flex-col sm:flex-row items-center justify-between border-b last:border-none py-6 px-6 hover:bg-gray-50 transition duration-200"
          >
            <div className="flex items-center gap-5 w-full sm:w-auto">
              {item.image && (
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-20 h-20 object-contain rounded-lg border"
                />
              )}
              <div>
                <h2 className="font-semibold text-lg text-gray-800">
                  {item.title}
                </h2>
                <p className="text-gray-500 text-sm">${item.price.toFixed(2)}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 mt-4 sm:mt-0">
              <button
                onClick={() => decreaseQuantity(item.id)}
                className="px-3 py-1.5 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold rounded-lg transition"
              >
                -
              </button>
              <span className="text-lg font-semibold text-gray-700">
                {item.quantity}
              </span>
              <button
                onClick={() => increaseQuantity(item.id)}
                className="px-3 py-1.5 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold rounded-lg transition"
              >
                +
              </button>
            </div>

            <div className="flex items-center gap-6 mt-4 sm:mt-0">
              <p className="font-semibold text-gray-800 text-lg">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-500 hover:text-red-600 transition"
              >
                <Trash2 size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-between mt-3">
        <button  className="bg-blue-500 text-white rounded-sm p-2"><Link to="/">Return to home</Link></button>
        <button onClick={clearCart} className="bg-red-500 text-white rounded-sm p-2">Clear cart</button>
      </div>

      <div className="mt-8 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Total:</h2>
        <p className="text-3xl font-bold text-green-600">
          ${total.toFixed(2)}
        </p>
      </div>

      <div className="mt-8 text-right">
        <button onClick={() => navigate("/checkout")} className="px-8 py-3 bg-black text-white font-semibold rounded-xl hover:bg-gray-800 transition">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}
