import type { Product } from "@/types/ProductType";
import axios from "axios";

export const fetcherFunction = async (url: string): Promise<Product[]> => {
  const response = await axios.get(url);
  return response.data;
};

export async function fetcher<T>(apiUrl: string): Promise<T> {
  const res = await axios.get<T>(apiUrl);
  
  return res.data;
}
