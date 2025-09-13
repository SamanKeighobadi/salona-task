import { useQuery } from "@tanstack/react-query";
import type { ApiResponse } from "../types/product.types";
import { getProducts } from "../services/product.services";

interface UseFetchProductsOptions {
  page?: number;
  pageSize?: number;
  enabled?: boolean;
}

/**
 * A custom React Query hook to fetch paginated products from the API.
 * 
 * @param options - Configuration options for fetching products.
 * @param options.page - The page number to fetch (default: 10).
 * @param options.pageSize - The number of products per page (default: 12).
 * @param options.enabled - Whether the query should automatically run (default: true).
 * @returns A React Query result object containing the product data or error.
 */
export const useFetchProducts = ({
  page = 10,
  pageSize = 12,
  enabled = true,
}: UseFetchProductsOptions = {}) => {
  return useQuery<ApiResponse, Error>({
    queryKey: ["products", page, pageSize],
    queryFn: () => getProducts(page, pageSize),
    placeholderData: (previousData) => previousData,
    enabled: enabled && page > 0,
    gcTime: 3 * 60 * 1000,
    retry: 3,
  });
};
