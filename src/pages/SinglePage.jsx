import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { useCartStore } from "../store/cartStore";

export default function SinglePage() {
  const [singleProduct, setsingleProduct] = useState({});
  const [quantity, setQuantity] = useState(1);
  const { id } = useParams();
  const { addToCart } = useCartStore();

  useEffect(() => {
    axios.get(`https://fakestoreapi.com/products/${id}`).then((res) => {
      setsingleProduct(res.data);
    });
  }, [id]);

  const handleAddToCart = () => {
    addToCart(singleProduct, quantity);
    alert(`${singleProduct.title} added to cart!`);
  };

  if (!singleProduct.title) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <p className="text-gray-500 text-lg animate-pulse">
          Loading product details...
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row justify-center items-center max-w-6xl mx-auto p-6 gap-10">
      {/* Image Section */}
      <div className="flex justify-center items-center bg-gray-50 rounded-2xl p-8 w-full md:w-1/2 shadow-sm">
        <img
          src={singleProduct.image}
          alt={singleProduct.title}
          className="w-64 md:w-80 h-64 md:h-96 object-contain transition-transform duration-300 hover:scale-105"
        />
      </div>

      {/* Product Details */}
      <div className="w-full md:w-1/2 flex flex-col gap-4">
        <p className="uppercase text-sm text-gray-500 tracking-wide">
          {singleProduct.category}
        </p>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 leading-snug">
          {singleProduct.title}
        </h1>
        <p className="text-gray-600 leading-relaxed text-sm md:text-base">
          {singleProduct.description}
        </p>

        <p className="text-3xl font-semibold text-[#DB4444] mt-2">
          ${singleProduct.price}
        </p>

        {/* Quantity and Buttons */}
        <div className="flex items-center gap-6 mt-4">
          <div className="flex items-center border rounded-xl overflow-hidden">
            <button
              onClick={() => setQuantity((q) => (q > 1 ? q - 1 : 1))}
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-lg font-semibold transition"
            >
              -
            </button>
            <span className="px-6 text-lg font-semibold">{quantity}</span>
            <button
              onClick={() => setQuantity((q) => q + 1)}
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-lg font-semibold transition"
            >
              +
            </button>
          </div>

          <button
            onClick={handleAddToCart}
            className="flex items-center gap-2 px-6 py-3 bg-[#DB4444] hover:bg-[#c63d3d] text-white font-semibold rounded-xl shadow-md transition-transform duration-200 hover:scale-105"
          >
            <ShoppingCart className="w-5 h-5" /> Add to Cart
          </button>
        </div>

        
      </div>
    </div>
  );
}
