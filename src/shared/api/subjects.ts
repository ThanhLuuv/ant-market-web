import { apiClient } from './client';
import { API_CONFIG } from './config';
import { type Subject, type ApiResponse } from '../types';

export const subjectsApi = {
  getSubjects: async (): Promise<Subject[]> => {
    const response = await apiClient.get<ApiResponse<Subject[]>>(API_CONFIG.ENDPOINTS.SUBJECTS.LIST);
    return response.data;
  },

  getSubjectsHierarchy: async (): Promise<Subject[]> => {
    const response = await apiClient.get<ApiResponse<Subject[]>>(API_CONFIG.ENDPOINTS.SUBJECTS.HIERARCHY);
    return response.data;
  },

  getSubject: async (id: number): Promise<Subject> => {
    const response = await apiClient.get<ApiResponse<Subject>>(API_CONFIG.ENDPOINTS.SUBJECTS.DETAIL(id));
    return response.data;
  },

  getSubjectBySlug: async (slug: string): Promise<Subject> => {
    const response = await apiClient.get<ApiResponse<Subject>>(API_CONFIG.ENDPOINTS.SUBJECTS.BY_SLUG(slug));
    return response.data;
  },

  getSubjectTree: async (): Promise<Subject[]> => {
    const response = await apiClient.get<ApiResponse<Subject[]>>(API_CONFIG.ENDPOINTS.SUBJECTS.HIERARCHY);
    return response.data;
  },

  createSubject: async (data: {
    name: string;
    parent_id?: number;
    is_active?: boolean;
  }): Promise<Subject> => {
    const response = await apiClient.post<ApiResponse<Subject>>('/subjects', data);
    return response.data;
  },

  updateSubject: async (id: number, data: Partial<Subject>): Promise<Subject> => {
    const response = await apiClient.patch<ApiResponse<Subject>>(`/subjects/${id}`, data);
    return response.data;
  },

  deleteSubject: async (id: number): Promise<void> => {
    await apiClient.delete(`/subjects/${id}`);
  },

  getPopularSubjects: async (limit: number = 10): Promise<Subject[]> => {
    const response = await apiClient.get<ApiResponse<Subject[]>>(`/subjects/popular?limit=${limit}`);
    return response.data;
  },
};

