import { apiClient } from './client';
import { API_CONFIG, buildQueryString } from './config';
import { type Teacher, type TeacherFilters, type PaginatedResponse, type ApiResponse } from '../types';

export const teachersApi = {
  getApprovedTeachers: async (): Promise<Teacher[]> => {
    const response = await apiClient.get<ApiResponse<Teacher[]>>(API_CONFIG.ENDPOINTS.TEACHERS.APPROVED);
    return response.data;
  },

  getTeachers: async (filters?: TeacherFilters): Promise<PaginatedResponse<Teacher>> => {
    const queryParams = buildQueryString({
      subject_id: filters?.subject_id,
      level: filters?.level,
      min_price: filters?.min_price,
      max_price: filters?.max_price,
      search: filters?.search,
    });

    const url = queryParams ? `${API_CONFIG.ENDPOINTS.TEACHERS.LIST}?${queryParams}` : API_CONFIG.ENDPOINTS.TEACHERS.LIST;
    const response = await apiClient.get<PaginatedResponse<Teacher>>(url);
    return response;
  },

  getTeacher: async (id: number): Promise<Teacher> => {
    const response = await apiClient.get<ApiResponse<Teacher>>(API_CONFIG.ENDPOINTS.TEACHERS.DETAIL(id));
    console.log(response.data);

    return response.data;
  },

  getTeacherProfile: async (): Promise<Teacher> => {
    const response = await apiClient.get<ApiResponse<Teacher>>(API_CONFIG.ENDPOINTS.TEACHERS.PROFILE);
    return response.data;
  },

  updateTeacherProfile: async (data: Partial<Teacher>): Promise<Teacher> => {
    const response = await apiClient.patch<ApiResponse<Teacher>>(API_CONFIG.ENDPOINTS.TEACHERS.UPDATE_PROFILE, data);
    return response.data;
  },

  createTeacherProfile: async (data: {
    bio?: string;
    years_experience?: number;
    base_rate?: number;
  }): Promise<Teacher> => {
    const response = await apiClient.post<ApiResponse<Teacher>>(API_CONFIG.ENDPOINTS.TEACHERS.CREATE, data);
    return response.data;
  },

  getTeacherSubjects: async (teacherId: number): Promise<any[]> => {
    const response = await apiClient.get<ApiResponse<any[]>>(`/teachers/${teacherId}/subjects`);
    return response.data;
  },

  addTeacherSubject: async (data: {
    subject_id: number;
    level: 'beginner' | 'intermediate' | 'advanced';
    years_experience?: number;
  }): Promise<any> => {
    const response = await apiClient.post<ApiResponse<any>>('/teachers/subjects', data);
    return response.data;
  },

  removeTeacherSubject: async (subjectId: number, level: string): Promise<void> => {
    await apiClient.delete(`/teachers/subjects/${subjectId}/${level}`);
  },

  getTeacherCertificates: async (teacherId: number): Promise<any[]> => {
    const response = await apiClient.get<ApiResponse<any[]>>(`/teachers/${teacherId}/certificates`);
    return response.data;
  },

  getMyCertificates: async (): Promise<any[]> => {
    const response = await apiClient.get<ApiResponse<any[]>>('/teachers/certificates');
    return response.data;
  },

  addCertificate: async (data: {
    title: string;
    issuer: string;
    issue_date?: string;
    expiry_date?: string;
    credential_id?: string;
    credential_url?: string;
    file?: File;
  }): Promise<any> => {
    const formData = new FormData();
    formData.append('title', data.title);
    formData.append('issuer', data.issuer);
    if (data.issue_date) formData.append('issue_date', data.issue_date);
    if (data.expiry_date) formData.append('expiry_date', data.expiry_date);
    if (data.credential_id) formData.append('credential_id', data.credential_id);
    if (data.credential_url) formData.append('credential_url', data.credential_url);
    if (data.file) formData.append('file', data.file);

    const response = await apiClient.post<ApiResponse<any>>('/teachers/certificates', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  updateCertificate: async (id: number, data: Partial<any>): Promise<any> => {
    const response = await apiClient.patch<ApiResponse<any>>(`/teachers/certificates/${id}`, data);
    return response.data;
  },

  deleteCertificate: async (id: number): Promise<void> => {
    await apiClient.delete(`/teachers/certificates/${id}`);
  },
};
