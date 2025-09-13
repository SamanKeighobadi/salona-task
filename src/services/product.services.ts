import type { AxiosResponse } from "axios";
import api from "../apis/Api"
import type { ApiResponse } from "../types/product.types"

/**
 * Fetches a paginated list of products from the API.
 * 
 * @param page - The page number to fetch (default: 1).
 * @param pageSize - The number of products per page (default: 12).
 * @returns A promise that resolves to the API response containing the product data.
 */
export const getProducts = async (page: number = 1, pageSize: number = 12): Promise<ApiResponse> => {
    const skip = (page - 1) * pageSize; 
    const response: AxiosResponse<ApiResponse> = await api.get(`/products?limit=${pageSize}&skip=${skip}`);
    return response.data;
  };