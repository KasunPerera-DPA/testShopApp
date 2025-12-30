import React from "react";
import { FaCartShopping, Fa1, FaRightFromBracket } from "react-icons/fa6";

interface HeaderProps {}

const Header: React.FC<HeaderProps> = () => {
  const cartCount = 0; // Replace with actual cart count from context or props
  const totalAmount = 0; // Replace with actual total amount from context or props
  return (
    <header className="bg-white border-b border-gray-200 py-4 px-6 md:px-12 flex items-center justify-between shadow-sm">
      {/* 1. Site Title */}
      <div className="text-2xl font-bold text-blue-600 tracking-tight cursor-pointer">
        My Shop
      </div>

      {/* Navigation Links */}
      <nav className="flex items-center space-x-6 md:space-x-8">
        {/* 2. My Cart Link */}
        <button className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 transition-colors">
          <div className="relative">
            <FaCartShopping size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                {cartCount}
              </span>
            )}
          </div>
          <span className="hidden sm:inline font-medium">My Cart</span>
          <span className="text-gray-900 font-semibold border-l pl-2 border-gray-300">
            ${totalAmount.toFixed(2)}
          </span>
        </button>

        {/* 3. My Orders Link */}
        <button className="flex items-center space-x-1.5 text-gray-700 hover:text-blue-600 transition-colors">
          <Fa1 size={20} />
          <span className="hidden sm:inline font-medium">My Orders</span>
        </button>

        {/* 4. Logout Link */}
        <button className="flex items-center space-x-1.5 text-red-500 hover:text-red-700 transition-colors font-medium">
          <FaRightFromBracket size={20} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </nav>
    </header>
  );
};

export default Header;
