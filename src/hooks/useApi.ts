/* eslint-disable @typescript-eslint/no-unused-vars */
import { deleteFetcher, getFetcher, postFetcher, putFetcher } from "@/lib/api/AxiosInstance";
import type { SWRError } from "@/types/FetchingType";
import type { Product } from "@/types/ProductType";
import type { SWRConfiguration } from "swr";
import useSWR, { mutate } from "swr";
import useSWRMutation from "swr/mutation";

export function useApi<T>(
  url: string | null, 
  config?: SWRConfiguration<T, SWRError>
) {
  return useSWR<T, SWRError>(
    url, 
    getFetcher, 
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: true,
      errorRetryCount: 3,
      errorRetryInterval: 1000,
      dedupingInterval: 2000,
      ...config,
    }
  );
}



/* export function useUsers(config?: SWRConfiguration<User[], SWRError>) {
  return useApi<User[]>('/users', config);
}

export function useUser(id: number | null, config?: SWRConfiguration<User, SWRError>) {
  return useApi<User>(id ? `/users/${id}` : null, config);
} */



export function useGetProducts(config?: SWRConfiguration<Product[], SWRError>) {
  return useApi<Product[]>('/products', config);
}

/* export function useUserPosts(userId: number | null, config?: SWRConfiguration<Product[], SWRError>) {
  return useApi<Product[]>(userId ? `/users/${userId}/posts` : null, config);
} */

// creating product with mutation
export function useCreateProduct() {
  return useSWRMutation(
    '/products',
    async (url: string, { arg }: { arg: Omit<Product, 'id'> }) => {
      return postFetcher<Product, Omit<Product, 'id'>>(url, { arg });
    },
    {
      onSuccess: (data, key) => {
        // Revalidate posts list after creation
        mutate('/products');
        console.log('Product created successfully:', data);
      },
      onError: (error) => {
        console.error('Failed to create product:', error);
      },
    }
  );
}


export function useUpdateProduct() {
  return useSWRMutation(
    /* (id: number) => `/posts/${id}`,
    putFetcher<Post, Partial<Post>>, */
    '/posts', // static key instead of a function
    async (url: string, { arg }: { arg: { id: number; data: Partial<Product> } }) => {
      return putFetcher<Product, Partial<Product>>(`${url}/${arg.id}`, { arg: arg.data });
    },
    {
      onSuccess: (data, key) => {
        // Revalidate both the specific post and posts list
        mutate(key);
        mutate('/posts');
        console.log('Post updated successfully:', data);
      },
      onError: (error) => {
        console.error('Failed to update post:', error);
      },
    }
  );
}


export function useDeleteProduct() {
  return useSWRMutation(
    /* (id: number) => `/posts/${id}`,
    deleteFetcher, */
    '/posts', // static key instead of a function
    async (url: string, { arg: id }: { arg: number }) => {
      return deleteFetcher<void>(`${url}/${id}`);
    },
    {
      onSuccess: (data, key) => {
        // Revalidate posts list after deletion
        mutate('/posts');
        console.log('Post deleted successfully');
      },
      onError: (error) => {
        console.error('Failed to delete post:', error);
      },
    }
  );
}