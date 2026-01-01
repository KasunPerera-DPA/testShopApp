"use client";

import React, { useState, useEffect } from "react";
import { getProducts } from "@/lib/productService";
import ProductCard from "@/components/ProductCard";
import { ProductsDto } from "@/lib/types";
import { getAccessToken } from "@auth0/nextjs-auth0/client";

interface ProductCListProps {}

const ProductCList: React.FC<ProductCListProps> = ({}) => {
  // State for storing the list of products
  const [products, setProducts] = useState<ProductsDto[]>([]);
  // State for tracking the loading status
  const [isLoading, setIsLoading] = useState<boolean>(true);
  // State for handling potential errors
  const [error, setError] = useState<string | null>(null);
  const [accessToken, setAccessToken] = useState<string | undefined>();

  // useEffect hook to fetch data when the component mounts
  useEffect(() => {
    async function getToken() {
      try {
        const accessToken = await getAccessToken();
        setAccessToken(accessToken);
      } catch (err) {}
    }

    getToken();

    async function fetchProducts() {
      setIsLoading(true); // Start loading
      setError(null); // Clear previous errors

      try {
        //const productList = await getProducts(accessToken);
        const productList = await getProducts();
        setProducts(productList ? productList : []); // Set the retrieved data
      } catch (err) {
        // Handle the error from the service function
        setError((err as Error).message || "An unknown error occurred.");
      } finally {
        setIsLoading(false); // Stop loading regardless of success or failure
      }
    }

    fetchProducts();
  }, [accessToken]);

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
    <div className="flex flex-wrap gap-8 p-15">
      {/* products.length */}
      {products.map((product, index) => (
        <div data-testid="productCard" key={`productCard_${index}`}>
          <ProductCard
            key={index}
            prodID={product.prodId}
            prodName={product.prodName}
            prodPrice={product.prodPrice}
            prodImage={product.prodImage}
          />
        </div>
      ))}
    </div>
  );
};

export default ProductCList;
