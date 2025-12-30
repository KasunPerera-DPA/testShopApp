import axios, { AxiosInstance, AxiosResponse } from "axios";
import { OrderItemsDto } from "@/lib/types"; // Import your product interface

// ** IMPORTANT: Replace with your actual backend URL **
const API_BASE_URL: string = "https://localhost:7215/api/orderItems";

// Create an instance of Axios with a predefined base URL and headers
const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
    // Add Authorization headers here if needed
  },
});

// GET (Read By ID)
// Returns a Promise that resolves to a single OrderItemsDto or null
export const getItemsByOrderId = async (
  id: string
): Promise<OrderItemsDto[] | null> => {
  try {
    // AxiosResponse<OrderItemsDto[]> specifies the type of the response data
    const response: AxiosResponse<OrderItemsDto[]> = await api.get(`/${id}`);
    return response.data;
  } catch (error: any) {
    // Better error handling using the error object from Axios
    throw new Error(error.response?.data?.title || error.message);
  }
};

// POST (Create)
export const addOrderItems = async (
  itemsData: Omit<OrderItemsDto[], "orderId"> | OrderItemsDto[]
): Promise<OrderItemsDto> => {
  try {
    const response: AxiosResponse<OrderItemsDto> = await api.post(
      "/",
      itemsData
    );
    return response.data;
  } catch (error: any) {
    throw new Error(error.response?.data?.title || error.message);
  }
};
