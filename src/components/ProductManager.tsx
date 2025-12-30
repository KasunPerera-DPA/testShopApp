"use client";

import React, { useState, useEffect } from "react";
import { getProducts, deleteProduct } from "@/lib/productService";
import { productFormData, ProductsDto } from "@/lib/types";
import { FaPenToSquare, FaRectangleXmark, FaSlack } from "react-icons/fa6";
import ProductForm from "./ProductForm";
import toast from "react-hot-toast";
import { getAccessToken } from "@auth0/nextjs-auth0/client";

interface ProductCListProps {}

const ProductCList: React.FC<ProductCListProps> = ({}) => {
  // State for storing the list of products
  const [products, setProducts] = useState<ProductsDto[]>([]);
  // State for tracking the loading status
  const [isLoading, setIsLoading] = useState<boolean>(true);
  // State for handling potential errors
  const [error, setError] = useState<string | null>(null);
  const [itemToUpdate, setItemToEdit] = useState<productFormData | undefined>();
  const [itemToDelete, setItemToDelete] = useState<
    productFormData | undefined
  >();
  const [showProdForm, setShowProdForm] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [itemAction, setItemAction] = useState("");
  const [accessToken, setAccessToken] = useState<string | undefined>();

  // useEffect hook to fetch data when the component mounts
  useEffect(() => {
    getToken();
    accessToken && fetchProducts();
    setItemToEdit({
      productId: "",
      productName: "",
      productPrice: "",
      productImage: null,
    });
  }, [accessToken]);

  const getToken = async () => {
    try {
      const accessToken = await getAccessToken();
      setAccessToken(accessToken);
    } catch (err) {}
  };

  const base64ToFile = (base64String: string, fileName: string): File => {
    // 1. Split the base64 string to get the content type and the data
    const [header, data] = base64String.split(",");
    const mime = header.match(/:(.*?);/)?.[1] || "image/png";

    // 2. Decode the base64 data
    const binaryString = atob(data);
    let n = binaryString.length;
    const u8arr = new Uint8Array(n);

    while (n--) {
      u8arr[n] = binaryString.charCodeAt(n);
    }

    // 3. Create and return the File object
    return new File([u8arr], fileName, { type: mime });
  };

  const fetchProducts = async () => {
    setIsLoading(true); // Start loading
    setError(null); // Clear previous errors

    try {
      const productList = await getProducts(accessToken);
      setProducts(productList ? productList : []); // Set the retrieved data
    } catch (err) {
      // Handle the error from the service function
      setError((err as Error).message || "An unknown error occurred.");
    } finally {
      setIsLoading(false); // Stop loading regardless of success or failure
    }
  };

  const confirmRemoval = (item: ProductsDto) => {
    const deleteItem: productFormData = {
      productId: item.prodId,
      productName: item.prodName,
      productPrice: item.prodPrice.toString(),
      productImage: base64ToFile(item.prodImage, item.prodName),
    };
    setShowConfirmModal(true);
    setItemToDelete(deleteItem);
  };

  const removeProduct = async () => {
    if (itemToDelete) {
      setShowConfirmModal(false);
      setIsLoading(true); // Start loading
      setError(null); // Clear previous errors
      try {
        await toast.promise(
          deleteProduct(itemToDelete.productId, accessToken),
          {
            loading: "Removing product...",
            success: <b>{itemToDelete.productName} removed!</b>,
            error: <b>Could not delete {itemToDelete.productName}.</b>,
          }
        );
      } catch (err) {
        setError((err as Error).message || "An unknown error occurred.");
      } finally {
        setIsLoading(false);
        fetchProducts();
      }
    }
  };

  const reloadPage = () => {
    setShowProdForm(false);
    setItemToEdit(undefined);
    fetchProducts();
  };

  const editProduct = (item: ProductsDto) => {
    setItemAction("Edit");
    const editItem: productFormData = {
      productId: item.prodId,
      productName: item.prodName,
      productPrice: item.prodPrice.toString(),
      productImage: base64ToFile(item.prodImage, item.prodName),
    };
    setShowProdForm(true);
    setItemToEdit(editItem);
    scrollToTop();
  };

  const addOrderItems = () => {
    setItemAction("Add");
    setShowProdForm(true);
    setItemToEdit(undefined);
    scrollToTop();
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth", // Optional: Use 'auto' for instant jump
    });
  };

  if (isLoading) {
    return <div className="loading-message">Loading products...</div>;
  }

  if (error) {
    return <div className="error-message">Error: {error}</div>;
  }

  if (products.length === 0) {
    return <div className="empty-message">No products found.</div>;
  }

  return (
    <>
      {showConfirmModal && (
        <div className="w-full h-screen fixed top-0 right-0 bg-gray-600/75 z-20 p-50 pt-10 overflow-y-auto">
          <div className="bg-white p-6 rounded-2xl shadow-xl max-w-sm mx-auto">
            <h3 className="text-xl font-bold text-gray-800">Remove Item?</h3>
            <p className="text-gray-500 mt-2">
              Are you sure you want to remove{" "}
              <span className="text-green-600 font-semibold">
                {itemToDelete?.productName}
              </span>{" "}
              from your shop?
            </p>
            <div className="flex gap-3 mt-6">
              <button
                className="flex-1 py-2 px-4 rounded-lg bg-gray-100 font-semibold cursor-pointer"
                onClick={() => setShowConfirmModal(false)}
              >
                Cancel
              </button>
              <button
                className="flex-1 py-2 px-4 rounded-lg bg-red-500 text-white font-semibold cursor-pointer"
                onClick={() => removeProduct()}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
      <div className="p-8 w-full max-w-6xl mx-auto">
        {showProdForm ? (
          <div className="flex flex-col w-full mb-10 bg-white rounded-xl shadow-2xl p-8 ">
            <div className="flex flex-row justify-between w-full ">
              <h2 className="w-full text-3xl font-bold text-gray-800 mb-6 border-b pb-2">
                {itemAction === "Add"
                  ? "Add New Product"
                  : `Update Product - ${itemToUpdate?.productName}`}
              </h2>
              <h2
                className="text-3xl font-bold text-right text-gray-800 mb-6 border-b pb-2 cursor-pointer"
                onClick={() => setShowProdForm(false)}
              >
                X
              </h2>
            </div>
            <div>
              <section>
                <ProductForm
                  itemToEdit={itemToUpdate}
                  itemAction={itemAction}
                  finalAction={() => reloadPage()}
                />
              </section>
            </div>
          </div>
        ) : (
          <div className="flex w-full justify-end pb-10">
            <button
              type="button"
              className="bg-lime-500 hover:bg-lime-600 text-white font-bold p-3 rounded-md transition text-lg cursor-pointer"
              onClick={() => addOrderItems()}
            >
              + Add New Product
            </button>
          </div>
        )}
        <section key="Available Products">
          <div className="overflow-hidden border border-gray-200 rounded-lg shadow-sm">
            <table className="min-w-full divide-y divide-gray-200 bg-white">
              <thead className="bg-lime-400/70">
                <tr>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-500 uppercase tracking-wider"></th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-500 uppercase tracking-wider">
                    ID
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-500 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-500 uppercase tracking-wider">
                    Price
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {products.map((product, index) => (
                  <tr
                    key={index}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      <div
                        className="w-[100px] h-[100px] bg-red-500 m-auto bg-cover bg-center"
                        style={{ backgroundImage: `url(${product.prodImage})` }}
                      ></div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-md text-gray-600 text-center">
                      {product.prodId}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-md font-bold text-green-700 text-center">
                      {product.prodName}
                    </td>
                    <td className="px-6 py-4 text-md text-gray-600 text-center">
                      ${product.prodPrice.toFixed(2)}
                    </td>
                    <td className="px-6 py-4 text-md text-gray-600 text-center">
                      <div className="flex flex-row gap-5 justify-center align-middle items-center px-6 py-4 text-lg text-gray-600 text-center">
                        <div
                          className="hover:text-lime-500 cursor-pointer"
                          onClick={() => editProduct(product)}
                        >
                          <FaPenToSquare />
                        </div>
                        <div
                          className="hover:text-lime-500 cursor-pointer"
                          onClick={() => confirmRemoval(product)}
                        >
                          <FaRectangleXmark />
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </>
  );
};

export default ProductCList;
