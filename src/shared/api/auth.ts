import { apiClient } from './client';
import { API_CONFIG } from './config';
import { type ApiResponse } from '../types';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  phone?: string;
}

export interface AuthResponse {
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
    avatarUrl: string | null;
  };
  token: string;
  expiresAt: string;
}

export interface ProfileResponse {
  id: string;
  email: string;
  name: string;
  role: string;
  iat: number;
  exp: number;
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}

export const authApi = {
  login: async (data: LoginRequest): Promise<ApiResponse<AuthResponse>> => {
    const response = await apiClient.post<ApiResponse<AuthResponse>>(API_CONFIG.ENDPOINTS.AUTH.LOGIN, data);
    return response;
  },

  register: async (data: RegisterRequest): Promise<ApiResponse<AuthResponse>> => {
    const response = await apiClient.post<ApiResponse<AuthResponse>>(API_CONFIG.ENDPOINTS.AUTH.REGISTER, data);
    return response;
  },

  logout: async (): Promise<ApiResponse<{ message: string }>> => {
    const response = await apiClient.post<ApiResponse<{ message: string }>>(API_CONFIG.ENDPOINTS.AUTH.LOGOUT);
    return response;
  },

  refreshToken: async (): Promise<ApiResponse<{ token: string; expiresAt: string }>> => {
    const response = await apiClient.post<ApiResponse<{ token: string; expiresAt: string }>>(API_CONFIG.ENDPOINTS.AUTH.REFRESH);
    return response;
  },

  getProfile: async (): Promise<ApiResponse<ProfileResponse>> => {
    const response = await apiClient.get<ApiResponse<ProfileResponse>>(API_CONFIG.ENDPOINTS.AUTH.PROFILE);
    return response;
  },

  changePassword: async (data: ChangePasswordRequest): Promise<ApiResponse<{ message: string }>> => {
    const response = await apiClient.post<ApiResponse<{ message: string }>>(API_CONFIG.ENDPOINTS.AUTH.CHANGE_PASSWORD, data);
    return response;
  },
};
