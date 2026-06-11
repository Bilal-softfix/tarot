export interface Role {
  id: number;
  name: string;
}

export interface User {
  id: number;
  full_name: string;
  phone: string;
  email: string;
  auth_provider: string;
  auth_provider_id: string | null;
  password_hash: string;
  role_id: number;
  otp_code: string | null;
  otp_expires_at: string | null;
  is_email_verified: boolean;
  last_login_at: string | null;
  last_login_ip: string | null;
  is_active: boolean;
  is_deleted: boolean;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  role: Role;
}

export interface LoginRequest {
  email: string;
  password: string;
  rememberMe?: boolean;
}

// Login response from API
export interface LoginResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    tokens:{
        accessToken:string
    }
    // tokens: AuthTokens;
  };
}