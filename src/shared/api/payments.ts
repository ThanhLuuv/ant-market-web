import { apiClient } from './client';
import { type Payment, type PaginatedResponse, type ApiResponse } from '../types';

export const paymentsApi = {
  getPayments: async (filters?: {
    student_id?: number;
    teacher_id?: number;
    status?: string;
    provider?: string;
    page?: number;
    limit?: number;
  }): Promise<PaginatedResponse<Payment>> => {
    const params = new URLSearchParams();
    
    if (filters?.student_id) params.append('student_id', filters.student_id.toString());
    if (filters?.teacher_id) params.append('teacher_id', filters.teacher_id.toString());
    if (filters?.status) params.append('status', filters.status);
    if (filters?.provider) params.append('provider', filters.provider);
    if (filters?.page) params.append('page', filters.page.toString());
    if (filters?.limit) params.append('limit', filters.limit.toString());

    const response = await apiClient.get<PaginatedResponse<Payment>>(`/payments?${params.toString()}`);
    return response;
  },

  getPayment: async (id: number): Promise<Payment> => {
    const response = await apiClient.get<ApiResponse<Payment>>(`/payments/${id}`);
    return response.data;
  },

  getMyPayments: async (): Promise<Payment[]> => {
    const response = await apiClient.get<ApiResponse<Payment[]>>('/payments/my');
    return response.data;
  },

  createPayment: async (data: {
    teacher_id: number;
    offering_id?: number;
    session_id?: number;
    amount: number;
    provider: 'vietqr' | 'payos' | 'vnpay';
  }): Promise<Payment> => {
    const response = await apiClient.post<ApiResponse<Payment>>('/payments', data);
    return response.data;
  },

  processPayment: async (id: number): Promise<{
    payment_url: string;
    qr_code?: string;
  }> => {
    const response = await apiClient.post<ApiResponse<{
      payment_url: string;
      qr_code?: string;
    }>>(`/payments/${id}/process`);
    return response.data;
  },

  verifyPayment: async (id: number): Promise<Payment> => {
    const response = await apiClient.post<ApiResponse<Payment>>(`/payments/${id}/verify`);
    return response.data;
  },

  refundPayment: async (id: number, reason?: string): Promise<Payment> => {
    const response = await apiClient.post<ApiResponse<Payment>>(`/payments/${id}/refund`, { reason });
    return response.data;
  },

  getPaymentMethods: async (): Promise<{
    vietqr: boolean;
    payos: boolean;
    vnpay: boolean;
  }> => {
    const response = await apiClient.get<ApiResponse<{
      vietqr: boolean;
      payos: boolean;
      vnpay: boolean;
    }>>('/payments/methods');
    return response.data;
  },

  // Webhook handlers (for server-side)
  handleWebhook: async (provider: string, payload: any): Promise<void> => {
    await apiClient.post(`/payments/webhook/${provider}`, payload);
  },
};
