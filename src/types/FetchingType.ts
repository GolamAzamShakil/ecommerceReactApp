export interface UserApiResponse {
  userId: string;
  userName: string;
  userEmail: string;
  isMfaEnabled?: boolean;
  roles: string[];
}

export interface ProductApiResponse<T> {
  data: T;
  message?: string;
  status: number;
  totalCount?: number;
}

export interface ApiError {
  success: false;
  message: string;
  errors?: Record<string, string>;
}

export interface SWRError {
  message: string;
  status?: number;
}
