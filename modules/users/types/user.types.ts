

import type { User, PaginationInfo, Gender } from '@/types/common.types';

// Users Response
export interface UsersResponse {
  success: boolean;
  message: string;
  data: {
    users: User[];
    totalCount: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

// User Query Params
export interface UserQueryParams {
  role?: 'admin' | 'reader' | 'customer';
  search?: string;
  page?: number;
  limit?: number;
  is_active?: boolean;
}

// Delete User
export interface DeleteUserRequest {
  email: string;
}