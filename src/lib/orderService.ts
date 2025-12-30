import axios, { AxiosInstance, AxiosResponse } from "axios";
import { OrdersDto, OrdersDtoAtomic } from "@/lib/types";

// ** IMPORTANT: Replace with your actual backend URL **
const API_BASE_URL: string = "https://localhost:7215/api/Orders";

// GET (Read All)
// Returns a Promise that resolves to an array of OrdersDto
export const getOrders = async (
  token: string | undefined
): Promise<OrdersDto[] | null> => {
  try {
    if (token) {
      // AxiosResponse<OrdersDto[]> specifies the type of the response data
      const response: AxiosResponse<OrdersDto[]> = await axios.get(
        API_BASE_URL,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      return response.data;
    } else {
      return null;
    }
  } catch (error: any) {
    // Better error handling using the error object from Axios
    throw new Error(error.response?.data?.title || error.message);
  }
};

// GET (Read By ID)
// Returns a Promise that resolves to a single OrdersDto or null
export const getOrdersByUser = async (
  id: string,
  token: string | undefined
): Promise<OrdersDto[] | null> => {
  try {
    if (token) {
      // AxiosResponse<OrdersDto[]> specifies the type of the response data
      const response: AxiosResponse<OrdersDto[]> = await axios.get(
        `${API_BASE_URL}/user/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      return response.data;
    } else {
      return null;
    }
  } catch (error: any) {
    // Better error handling using the error object from Axios
    throw new Error(error.response?.data?.title || error.message);
  }
};

// POST (Create)
export const addOrder = async (
  orderData: Omit<OrdersDtoAtomic, "orderId"> | OrdersDtoAtomic,
  token: string | undefined
): Promise<OrdersDtoAtomic | null> => {
  try {
    if (token) {
      const response: AxiosResponse<OrdersDtoAtomic> = await axios.post(
        API_BASE_URL,
        orderData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      return response.data;
    } else {
      return null;
    }
  } catch (error: any) {
    throw new Error(error.response?.data?.title || error.message);
  }
};
