
export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data: T;
}

export interface PaginationInfo {
  totalCount: number;
  page: number;
  limit: number;
  totalPages: number;
}


export interface PaginatedResponse<T> {
  items: T[];
  pagination: PaginationInfo;
}


export type Gender = 'MALE' | 'FEMALE' | 'OTHER';


export type UserRole = 'admin' | 'reader' | 'customer';

// Base User
export interface BaseUser {
  id: number;
  full_name: string;
  phone: string;
  email: string;
  gender: Gender | null;
  role_id: number;
  is_active: boolean;
  is_email_verified: boolean;
  created_at: string;
  updated_at: string;
}

// Role
export interface Role {
  id: number;
  name: string;
}

// User with Role
export interface User extends BaseUser {
  role: Role;
  auth_provider: string;
  auth_provider_id: string | null;
  last_login_at: string | null;
  last_login_ip: string | null;
}

// Language
export interface Language {
  id: number;
  name: string;
  code: string;
  is_active: boolean;
  is_deleted: boolean;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
}

// Speciality
export interface Speciality {
  id: number;
  name: string;
  slug: string;
  icon: string | null;
  specialty_type: 'READING_TYPE' | 'CATEGORY';
  display_order: number;
  is_active: boolean;
  is_deleted: boolean;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
}

// API Error
export interface ApiError {
  status: number;
  message: string;
  errors?: Record<string, string[]>;
}