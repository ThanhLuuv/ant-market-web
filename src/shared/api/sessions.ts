import { apiClient } from './client';
import { type Session, type PaginatedResponse, type ApiResponse } from '../types';

export const sessionsApi = {
  getSessions: async (filters?: {
    teacher_id?: number;
    student_id?: number;
    status?: string;
    page?: number;
    limit?: number;
  }): Promise<PaginatedResponse<Session>> => {
    const params = new URLSearchParams();
    
    if (filters?.teacher_id) params.append('teacher_id', filters.teacher_id.toString());
    if (filters?.student_id) params.append('student_id', filters.student_id.toString());
    if (filters?.status) params.append('status', filters.status);
    if (filters?.page) params.append('page', filters.page.toString());
    if (filters?.limit) params.append('limit', filters.limit.toString());

    const response = await apiClient.get<PaginatedResponse<Session>>(`/sessions?${params.toString()}`);
    return response;
  },

  getSession: async (id: number): Promise<Session> => {
    const response = await apiClient.get<ApiResponse<Session>>(`/sessions/${id}`);
    return response.data;
  },

  getMySessions: async (): Promise<Session[]> => {
    const response = await apiClient.get<ApiResponse<Session[]>>('/sessions/my');
    return response.data;
  },

  createSession: async (data: {
    teacher_id: number;
    offering_id?: number;
    title: string;
    scheduled_time?: string;
    duration_minutes: number;
    notes?: string;
  }): Promise<Session> => {
    const response = await apiClient.post<ApiResponse<Session>>('/sessions', data);
    return response.data;
  },

  updateSession: async (id: number, data: Partial<Session>): Promise<Session> => {
    const response = await apiClient.patch<ApiResponse<Session>>(`/sessions/${id}`, data);
    return response.data;
  },

  confirmSession: async (id: number, data: {
    meet_link?: string;
    notes?: string;
  }): Promise<Session> => {
    const response = await apiClient.patch<ApiResponse<Session>>(`/sessions/${id}/confirm`, data);
    return response.data;
  },

  cancelSession: async (id: number, reason?: string): Promise<Session> => {
    const response = await apiClient.patch<ApiResponse<Session>>(`/sessions/${id}/cancel`, { reason });
    return response.data;
  },

  completeSession: async (id: number, notes?: string): Promise<Session> => {
    const response = await apiClient.patch<ApiResponse<Session>>(`/sessions/${id}/complete`, { notes });
    return response.data;
  },

  deleteSession: async (id: number): Promise<void> => {
    await apiClient.delete(`/sessions/${id}`);
  },

  requestSession: async (data: {
    teacher_id: number;
    offering_id?: number;
    title: string;
    preferred_time?: string;
    duration_minutes: number;
    notes?: string;
  }): Promise<Session> => {
    const response = await apiClient.post<ApiResponse<Session>>('/sessions/request', data);
    return response.data;
  },
};
