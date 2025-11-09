import type { AxiosError, AxiosInstance, AxiosResponse } from "axios";
import { getApiEndpoint, getApiHeaders } from "./GetApiEndpoint";
import axios from "axios";

const createAxiosInstance = async (): Promise<AxiosInstance> => {
  const baseURL = await getApiEndpoint('');
  const headers = await getApiHeaders();
  
  const instance = axios.create({
    baseURL,
    timeout: 10000,
    headers,
    withCredentials: false, // Include cookies if needed
  });

  // Request interceptor
  instance.interceptors.request.use(
    (config) => {
      console.log(`Making ${config.method?.toUpperCase()} request to:`, config.url);
      return config;
    },
    (error) => {
      console.error('Request interceptor error:', error);
      return Promise.reject(error);
    }
  );

  
  instance.interceptors.response.use(
    (response: AxiosResponse) => {
      console.log('Response received:', response.status, response.statusText);
      return response;
    },
    (error: AxiosError) => {
      console.error('Response interceptor error:', error);
      
      const status = error.response?.status;
      if (status === 401) {
        console.error('Unauthorized - redirecting to login');
        // redirect logic here
      } else if (status === 403) {
        console.error('Forbidden - insufficient permissions');
      } else if (status && status >= 500) {
        console.error('Server error - please try again later');
      }
      
      return Promise.reject(error);
    }
  );

  return instance;
};

// Cache for axios instance
let axiosInstance: AxiosInstance | null = null;

const getAxiosInstance = async (): Promise<AxiosInstance> => {
  if (!axiosInstance) {
    axiosInstance = await createAxiosInstance();
  }
  return axiosInstance;
};


export const getFetcher = async <T>(url: string): Promise<T> => {
  try {
    const instance = await getAxiosInstance();
    const response = await instance.get<T>(url);
    return response.data;
  } catch (error) {
    console.error('Fetcher error:', error);
    
    if (axios.isAxiosError(error)) {
      const message = error.response?.data?.message || error.message || 'An error occurred';
      const status = error.response?.status;
      throw new Error(`${message}${status ? ` (${status})` : ''}`);
    }
    
    throw error;
  }
};


export const postFetcher = async <T, D = unknown>(url: string, { arg: data }: { arg: D }): Promise<T> => {
  try {
    const instance = await getAxiosInstance();
    const response = await instance.post<T>(url, data);
    return response.data;
  } catch (error) {
    console.error('POST fetcher error:', error);
    
    if (axios.isAxiosError(error)) {
      const message = error.response?.data?.message || error.message || 'An error occurred';
      const status = error.response?.status;
      throw new Error(`${message}${status ? ` (${status})` : ''}`);
    }
    
    throw error;
  }
};


export const putFetcher = async <T, D = unknown>(url: string, { arg: data }: { arg: D }): Promise<T> => {
  try {
    const instance = await getAxiosInstance();
    const response = await instance.put<T>(url, data);
    return response.data;
  } catch (error) {
    console.error('PUT fetcher error:', error);
    
    if (axios.isAxiosError(error)) {
      const message = error.response?.data?.message || error.message || 'An error occurred';
      const status = error.response?.status;
      throw new Error(`${message}${status ? ` (${status})` : ''}`);
    }
    
    throw error;
  }
};


export const deleteFetcher = async <T>(url: string): Promise<T> => {
  try {
    const instance = await getAxiosInstance();
    const response = await instance.delete<T>(url);
    return response.data;
  } catch (error) {
    console.error('DELETE fetcher error:', error);
    
    if (axios.isAxiosError(error)) {
      const message = error.response?.data?.message || error.message || 'An error occurred';
      const status = error.response?.status;
      throw new Error(`${message}${status ? ` (${status})` : ''}`);
    }
    
    throw error;
  }
};

/* export const postFetcherStrict = async <
  T, 
  D extends Record<string, unknown> = Record<string, unknown>
>(url: string, { arg: data }: { arg: D }): Promise<T> => {
  try {
    const instance = await getAxiosInstance();
    const response = await instance.post<T>(url, data);
    return response.data;
  } catch (error) {
    console.error('POST fetcher error:', error);
    
    if (axios.isAxiosError(error)) {
      const message = error.response?.data?.message || error.message || 'An error occurred';
      const status = error.response?.status;
      throw new Error(`${message}${status ? ` (${status})` : ''}`);
    }
    
    throw error;
  }
}; */

// JSON-serializable constraint
/* type JSONValue = string | number | boolean | null | JSONObject | JSONArray;
interface JSONObject { [key: string]: JSONValue; }
interface JSONArray extends Array<JSONValue> {}

export const postFetcherJSON = async <T, D extends JSONValue = JSONObject>(
  url: string, 
  { arg: data }: { arg: D }
): Promise<T> => {
  try {
    const instance = await getAxiosInstance();
    const response = await instance.post<T>(url, data);
    return response.data;
  } catch (error) {
    console.error('POST fetcher error:', error);
    
    if (axios.isAxiosError(error)) {
      const message = error.response?.data?.message || error.message || 'An error occurred';
      const status = error.response?.status;
      throw new Error(`${message}${status ? ` (${status})` : ''}`);
    }
    
    throw error;
  }
}; */