"use client";

import Image from "next/image";
import React from "react";
import { FaCartPlus, FaMagnifyingGlass } from "react-icons/fa6";
import { useCart } from "@/lib/CartContext";
import { CartItem } from "@/lib/types";
import { useUser } from "@auth0/nextjs-auth0/client";
import toast from "react-hot-toast";

interface ProductCardProps {
  prodID: string;
  prodName: string;
  prodPrice: number;
  prodImage: string;
}

const ProductCard: React.FC<ProductCardProps> = ({
  prodID,
  prodName,
  prodPrice,
  prodImage,
}) => {
  const { addItemToCart } = useCart();

  const user = useUser();

  const handleclickfunc = (loggedUser: any) => {
    loggedUser
      ? addItemToCart({
          id: prodID,
          name: prodName,
          price: prodPrice,
        } as CartItem)
      : toast.error("Please Log In to continue shopping");
  };

  return (
    <>
      <div
        key={prodID}
        className="bg-white p-4 shadow-sm relative text-center border-2 border-gray-100"
      >
        <div
          className={`w-[200px] h-[200px] bg-cover bg-center`}
          style={{ backgroundImage: `url(${prodImage})` }}
        ></div>
        <div className="flex flex-col-2 justify-between p-2">
          <div className="text-start">
            <h3 className="text-lg font-medium ">{prodName}</h3>
            <p className="text-green-700 mt-1">${prodPrice.toFixed(2)}</p>
          </div>
          <div className="justify-end flex items-center">
            <button
              onClick={() =>
                handleclickfunc(user ? user.user?.email : undefined)
              }
              type="button"
              aria-label="Add"
              data-testid="add-icon-button"
              className="rounded-none text-lime-500 hover:text-lime-600 text-4xl font-semibold cursor-pointer"
            >
              <FaCartPlus />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductCard;
