import { apiClient } from './client';
import { API_CONFIG, buildQueryString } from './config';
import { type Offering, type OfferingFilters, type PaginatedResponse, type ApiResponse } from '../types';

export const offeringsApi = {
  getOfferings: async (filters?: OfferingFilters): Promise<PaginatedResponse<Offering>> => {
    const queryParams = buildQueryString({
      subjectId: filters?.subject_id,
      level: filters?.level,
      minPrice: filters?.min_price,
      maxPrice: filters?.max_price,
      status: filters?.status,
      search: filters?.search,
      teacherId: filters?.teacher_id,
    });

    const url = queryParams ? `${API_CONFIG.ENDPOINTS.OFFERINGS.LIST}?${queryParams}` : API_CONFIG.ENDPOINTS.OFFERINGS.LIST;
    const response = await apiClient.get<PaginatedResponse<Offering>>(url);
    return response;
  },

  getFeaturedOfferings: async (limit: number = 6): Promise<Offering[]> => {
    const queryParams = buildQueryString({ limit });
    const url = queryParams ? `${API_CONFIG.ENDPOINTS.OFFERINGS.FEATURED}?${queryParams}` : API_CONFIG.ENDPOINTS.OFFERINGS.FEATURED;
    const response = await apiClient.get<ApiResponse<Offering[]>>(url);
    return response.data;
  },

  getOffering: async (id: number): Promise<Offering> => {
    const response = await apiClient.get<ApiResponse<Offering>>(API_CONFIG.ENDPOINTS.OFFERINGS.DETAIL(id));
    return response.data;
  },

  getMyOfferings: async (): Promise<Offering[]> => {
    const response = await apiClient.get<ApiResponse<Offering[]>>(API_CONFIG.ENDPOINTS.OFFERINGS.CREATE);
    return response.data;
  },

  createOffering: async (data: {
    title: string;
    tagline?: string;
    subjectId: number;
    level: 'beginner' | 'intermediate' | 'advanced';
    pricingModel: 'package' | 'per_session';
    price: number;
    currency?: string;
    sessionsCount: number;
    minutesPerSession: number;
    trialAvailable?: boolean;
    trialPrice?: number;
    outcomes: string[];
    targetAudience?: string;
    prerequisites?: string;
    syllabusShort: string[];
    coverUrl?: string;
  }): Promise<Offering> => {
    const response = await apiClient.post<ApiResponse<Offering>>(API_CONFIG.ENDPOINTS.OFFERINGS.CREATE, data);
    return response.data;
  },

  updateOffering: async (id: number, data: Partial<Offering>): Promise<Offering> => {
    const response = await apiClient.patch<ApiResponse<Offering>>(API_CONFIG.ENDPOINTS.OFFERINGS.UPDATE(id), data);
    return response.data;
  },

  deleteOffering: async (id: number): Promise<void> => {
    await apiClient.delete(API_CONFIG.ENDPOINTS.OFFERINGS.DELETE(id));
  },

  publishOffering: async (id: number): Promise<Offering> => {
    const response = await apiClient.patch<ApiResponse<Offering>>(API_CONFIG.ENDPOINTS.OFFERINGS.PUBLISH(id));
    return response.data;
  },

  unpublishOffering: async (id: number): Promise<Offering> => {
    const response = await apiClient.patch<ApiResponse<Offering>>(API_CONFIG.ENDPOINTS.OFFERINGS.UNPUBLISH(id));
    return response.data;
  },

  enrollInOffering: async (offeringId: number): Promise<any> => {
    const response = await apiClient.post<ApiResponse<any>>(API_CONFIG.ENDPOINTS.OFFERINGS.ENROLL(offeringId));
    return response.data;
  },

  getMyEnrollments: async (): Promise<any[]> => {
    const response = await apiClient.get<ApiResponse<any[]>>(API_CONFIG.ENDPOINTS.OFFERINGS.ENROLLMENTS);
    return response.data;
  },
};

