'use server';

export async function getApiBaseUrl(): Promise<string> {
  const baseUrl = process.env.VITE_BASE_URL || process.env.BASE_URL || process.env.NEXT_PUBLIC_BASE_URL;
  
  if (!baseUrl) {
    throw new Error('API base URL is not configured');
  }
  
  return baseUrl;
}

export async function getApiEndpoint(path: string) {
  const baseUrl = process.env.BASE_URL;
  return `${baseUrl}${path}`;
}

export async function getApiHeaders(): Promise<Record<string, string>> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  
  if (process.env.BASE_URL) {
    headers['Authorization'] = `Bearer ${process.env.BASE_URL}`;
  }
  
  return headers;
}