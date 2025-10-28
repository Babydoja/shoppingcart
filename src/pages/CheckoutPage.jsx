import React, { useState } from "react";
import { useCartStore } from "../store/cartStore";
import { useNavigate } from "react-router-dom";
import { getAuth } from "firebase/auth";
import { PayPalButtons } from "@paypal/react-paypal-js";

export default function CheckoutPage() {
  const { cart, clearCart } = useCartStore();
  const navigate = useNavigate();
  const auth = getAuth();
  const user = auth.currentUser;

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    phone: "",
    paymentMethod: "card",
  });

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.address || !form.city || !form.phone) {
      alert("Please fill out all required fields!");
      return;
    }

    // 💳 Card or Cash on Delivery
    if (form.paymentMethod !== "paypal") {
      alert(`🎉 Order placed successfully!\nTotal: $${total.toFixed(2)}`);
      clearCart();
      navigate("/");
    }
  };

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh]">
        <h2 className="text-2xl font-semibold text-gray-700 mb-3">
          Your cart is empty 🛒
        </h2>
        <p className="text-gray-500">Add some products before checking out.</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-2 gap-10">
      {/* 🧾 Left: Checkout Form */}
      <form onSubmit={handleSubmit} className="bg-white shadow-md rounded-2xl p-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">
          Shipping Information
        </h2>

        <div className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-black outline-none"
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-black outline-none"
          />
          <input
            type="text"
            name="address"
            placeholder="Street Address"
            value={form.address}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-black outline-none"
          />
          <input
            type="text"
            name="city"
            placeholder="City"
            value={form.city}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-black outline-none"
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-black outline-none"
          />
        </div>

        <h2 className="text-2xl font-bold mt-8 mb-4 text-gray-800">Payment Method</h2>

        <div className="space-y-3">
          <label className="flex items-center gap-3">
            <input
              type="radio"
              name="paymentMethod"
              value="card"
              checked={form.paymentMethod === "card"}
              onChange={handleChange}
            />
            <span>Credit / Debit Card</span>
          </label>

          <label className="flex items-center gap-3">
            <input
              type="radio"
              name="paymentMethod"
              value="paypal"
              checked={form.paymentMethod === "paypal"}
              onChange={handleChange}
            />
            <span>PayPal</span>
          </label>

          <label className="flex items-center gap-3">
            <input
              type="radio"
              name="paymentMethod"
              value="cash"
              checked={form.paymentMethod === "cash"}
              onChange={handleChange}
            />
            <span>Cash on Delivery</span>
          </label>
        </div>

        {/* 🧾 Button or PayPal Checkout */}
        {form.paymentMethod === "paypal" ? (
          <div className="mt-8">
            {!user ? (
              <button
                type="button"
                onClick={() => navigate("/login")}
                className="w-full py-3 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition"
              >
                Login to Pay with PayPal
              </button>
            ) : (
              <PayPalButtons
                 createOrder ={ (data,actions) => {
                  return actions.order.create({
                      purchase_units: [
                          {
                              amount: {
                                  value: total,
                              },
                          },
                      ],
                  });
              }
            }
                // style={{ layout: "vertical" }}
                // createOrder={(data, actions) => {
                //   return actions.order.create({
                //     purchase_units: [
                //       {
                //         amount: {
                //           value: total.toFixed(2),
                //         },
                //       },
                //     ],
                //   });
                // }}

                // onApprove={async (data, actions) => {
                //   const details = await actions.order.capture();
                //   alert(
                //     `🎉 Payment successful! Thank you`
                //   );
                //   clearCart();
                //   navigate("/");
                // }}
                // onError={(err) => {
                //   console.error(err);
                //   alert("Something went wrong with PayPal Checkout.");
                // }}
              />
            )}
          </div>
        ) : (
          <button
            type="submit"
            className="w-full mt-8 py-3 bg-black text-white rounded-xl font-semibold hover:bg-gray-800 transition"
          >
            Place Order
          </button>
        )}
      </form>

      {/* 🛒 Right: Order Summary */}
      <div className="bg-white shadow-md rounded-2xl p-6 h-fit">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Order Summary</h2>
        <div className="divide-y">
          {cart.map((item) => (
            <div key={item.id} className="flex justify-between items-center py-4">
              <div className="flex items-center gap-3">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-14 h-14 object-contain border rounded-lg"
                />
                <div>
                  <p className="font-semibold text-gray-800">{item.title}</p>
                  <p className="text-sm text-gray-500">
                    {item.quantity} × ${item.price.toFixed(2)}
                  </p>
                </div>
              </div>
              <p className="font-semibold text-gray-800">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
            </div>
          ))}
        </div>

        <div className="border-t mt-6 pt-4 flex justify-between text-lg font-bold text-gray-800">
          <span>Total:</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
