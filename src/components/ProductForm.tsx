"use client";

import React, { useState, ChangeEvent, FormEvent, useEffect } from "react";
import { addProduct, updateProduct } from "@/lib/productService";
import { ProductsDto, productFormData, ProductFormProps } from "@/lib/types";
import { getAccessToken } from "@auth0/nextjs-auth0/client";
import toast from "react-hot-toast";

const ProductForm: React.FC<ProductFormProps> = ({
  itemToEdit,
  itemAction,
  finalAction,
}) => {
  // Use the FormData interface to strongly type the state
  const [formData, setFormData] = useState<productFormData>({
    productId: "",
    productName: "",
    productPrice: "",
    productImage: null,
  });

  // State to hold the temporary URL for the image preview
  // Type is explicitly defined as string or null
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const [accessToken, setAccessToken] = useState<string | undefined>();

  useEffect(() => {
    if (itemToEdit) {
      setFormData(itemToEdit); // If the item has a File object, create a preview for it
      if (itemToEdit.productImage instanceof File) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setImagePreviewUrl(reader.result as string);
        };
        reader.readAsDataURL(itemToEdit.productImage);
      }
    }
  }, [itemToEdit]);
  //editItem && setImagePreviewUrl(base64ToFile(editItem.productImage,editItem.productName));

  const getToken = async () => {
    try {
      const accessToken = await getAccessToken();
      setAccessToken(accessToken);
    } catch (err) {}
  };

  getToken();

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

  /**
   * Handles changes for all text/number inputs.
   * Uses ChangeEvent<HTMLInputElement> for strong typing.
   */
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  /**
   * Handles changes for the file input and generates the preview URL.
   * Uses ChangeEvent<HTMLInputElement> for strong typing.
   */
  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    // Check if files exist and get the first one
    const file = e.target.files ? e.target.files[0] : null;

    if (file) {
      // 1. Store the File object in the state
      setFormData((prevData) => ({
        ...prevData,
        productImage: file,
      }));

      // 2. Create a URL for the preview using FileReader
      const reader = new FileReader();

      reader.onloadend = () => {
        // The reader.result type is string | ArrayBuffer | null.
        // Since we used readAsDataURL, we assert it as string.
        if (reader.result) {
          setImagePreviewUrl(reader.result as string);
        }
      };

      // Reads the file data into a data URL (Base64 string)
      reader.readAsDataURL(file);
    } else {
      setFormData((prevData) => ({
        ...prevData,
        productImage: null,
      }));
      setImagePreviewUrl(null);
    }
  };

  const EmptyFormData = (form: HTMLFormElement) => {
    setFormData({
      productId: "",
      productName: "",
      productPrice: "",
      productImage: null,
    });
    form.reset();
    setImagePreviewUrl(null);
  };
  /**
   * Handles form submission.
   * Uses FormEvent for strong typing.
   */
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    //console.log("Form Data Submitted:", e.target as HTMLFormElement);
    const formAsHTMLELE = e.target as HTMLFormElement;
    const newProductData: ProductsDto = {
      prodId: formData.productId,
      prodName: formData.productName,
      prodImage: imagePreviewUrl || "noImage",
      prodPrice: parseFloat(formData.productPrice),
    };
    // In a production app, you would use FormData and fetch/axios here
    // to send the File object to your API endpoint..

    if (itemAction === "Add") {
      try {
        // Calls the DELETE endpoint productImage.name
        await addProduct(newProductData, accessToken);
        toast.success(`Product created successfully.`);
        setImagePreviewUrl(null);
        EmptyFormData(formAsHTMLELE);
        finalAction();
      } catch (error) {
        console.error("Creation error:", error);
        error == "Error: item is there"
          ? toast.error(`Already Existing Product ID`)
          : toast.error(`Failed`);
      }
    } else {
      try {
        // Calls the DELETE endpoint productImage.name
        await updateProduct(newProductData.prodId, newProductData, accessToken);
        toast.success(`Product Updated successfully.`);
        setImagePreviewUrl(null);
        EmptyFormData(formAsHTMLELE);
        finalAction();
      } catch (error) {
        console.error("Update error:", error);
        toast.error(`Failed`);
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="flex flex-row gap-10">
        <div className="w-1/2">
          <div className="mb-5">
            <label
              htmlFor="productId"
              className="block text-sm font-medium text-gray-700"
            >
              Product ID
            </label>
            <input
              type="text"
              name="productId"
              id="productId"
              value={formData.productId}
              onChange={handleChange}
              required
              className={`mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm ${
                itemAction === "Edit" && "bg-gray-100 text-gray-500"
              }`}
              placeholder="e.g., SKU-12345"
              disabled={itemAction === "Edit" ? true : false}
            />
          </div>

          {/* Product Name */}
          <div className="mb-5">
            <label
              htmlFor="productName"
              className="block text-sm font-medium text-gray-700"
            >
              Product Name
            </label>
            <input
              type="text"
              name="productName"
              id="productName"
              value={formData.productName}
              onChange={handleChange}
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              placeholder="e.g., Premium Leather Wallet"
            />
          </div>

          {/* Product Price */}
          <div>
            <label
              htmlFor="productPrice"
              className="block text-sm font-medium text-gray-700"
            >
              Product Price ($)
            </label>
            <input
              type="number"
              name="productPrice"
              id="productPrice"
              // Note: Keep price as string in state for easier input handling,
              // then convert to number before sending to API if needed.
              value={formData.productPrice}
              onChange={handleChange}
              required
              min="0.01"
              step="0.01"
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              placeholder="e.g., 49.99"
            />
          </div>
        </div>

        {/* Product Image and Preview Container */}
        <div>
          <label
            htmlFor="productImage"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Product Image
          </label>

          {/* Image Upload Input */}
          <input
            type="file"
            name="productImage"
            id="productImage"
            accept="image/*"
            onChange={handleImageChange}
            required={!imagePreviewUrl}
            className="block w-full text-sm text-gray-500 
                file:mr-4 file:py-2 file:px-4
                file:rounded-full file:border-0
                file:text-sm file:font-semibold
                file:bg-indigo-50 file:text-indigo-700
                hover:file:bg-indigo-100"
          />

          {/* Image Preview Area */}
          {imagePreviewUrl && (
            <div className="mt-4 border-2 border-dashed border-gray-300 rounded-lg p-4 bg-gray-50 flex flex-col items-center">
              <p className="text-sm font-semibold text-gray-600 mb-2">
                Image Preview:
              </p>
              <img
                src={imagePreviewUrl}
                alt="Product Preview"
                className="max-w-full h-40 object-contain rounded-md shadow-lg"
              />
            </div>
          )}
        </div>
      </div>

      {/* Submit Button */}
      <div className="flex w-full justify-end">
        <button
          type="submit"
          className="bg-lime-500 hover:bg-lime-600 text-white font-bold p-3 rounded-md transition text-lg cursor-pointer"
        >
          {itemAction === "Add" ? "Add Product" : "Update Product"}
        </button>
      </div>
    </form>
  );
};

export default ProductForm;
