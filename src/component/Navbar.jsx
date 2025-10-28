import { Heart, Search, ShoppingCart, User2 } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";
import { useCartStore } from "../store/cartStore";

export default function Navbar() {
  const { cart } = useCartStore();
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="flex justify-around shadow-md h-[10vh] z-10 bg-white items-center sticky top-0">
      <div>
        <h1 className="font-bold text-2xl">ExClusive</h1>
      </div>
      <div>
        <ul className="md:flex hidden gap-10 items-center">
          <li><Link to="/">Home</Link></li>
          <li>Contact</li>
          <li><Link to='/about'>About</Link></li>
          <li><Link to='/signup'>Sign up</Link></li>
          <li><Link to="/shop">Product</Link></li>
        </ul>
      </div>
      <div className="md:flex gap-6 items-center">
        <div className="md:flex hidden relative items-center">
          <input
            type="text"
            placeholder="What are you looking for?"
            className="bg-gray-200 text-[#0000005d] w-[270px] px-6 py-2 rounded-[5px]"
          />
          <Search className="absolute top-2 right-3" />
        </div>
        <div className="flex gap-6 items-center">
          <Link to="/cart" className="relative">
            <ShoppingCart />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </Link>
          <Heart />
          <User2 />
        </div>
      </div>
    </div>
  );
}
