// API Configuration
export const API_CONFIG = {
  // Base URL for the API
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api',
  
  // Timeout for requests (in milliseconds)
  TIMEOUT: 10000,
  
  // Default headers
  DEFAULT_HEADERS: {
    'Content-Type': 'application/json',
  },
  
  // API Endpoints
  ENDPOINTS: {
    // Auth endpoints
    AUTH: {
      LOGIN: '/auth/login',
      REGISTER: '/auth/register',
      LOGOUT: '/auth/logout',
      REFRESH: '/auth/refresh',
      PROFILE: '/auth/profile',
      CHANGE_PASSWORD: '/auth/change-password',
    },
    
    // User endpoints
    USERS: {
      LIST: '/users',
      DETAIL: (id: number) => `/users/${id}`,
      UPDATE_ROLE: (id: number) => `/users/${id}/role`,
      DELETE: (id: number) => `/users/${id}`,
      ROLES: '/users/roles',
      STATS: '/users/stats',
    },
    
    // Teacher endpoints
    TEACHERS: {
      LIST: '/teachers',
      APPROVED: '/teachers/approved',
      DETAIL: (id: number) => `/teachers/${id}`,
      PROFILE: '/teachers/profile',
      CREATE: '/teachers',
      UPDATE_PROFILE: '/teachers/profile',
      UPDATE_STATUS: (id: number) => `/teachers/${id}/status`,
      DELETE: (id: number) => `/teachers/${id}`,
      STATS: '/teachers/stats/overview',
    },
    
    // Subject endpoints
    SUBJECTS: {
      LIST: '/subjects',
      HIERARCHY: '/subjects/hierarchy',
      DETAIL: (id: number) => `/subjects/${id}`,
      BY_SLUG: (slug: string) => `/subjects/slug/${slug}`,
      CREATE: '/subjects',
      UPDATE: (id: number) => `/subjects/${id}`,
      DELETE: (id: number) => `/subjects/${id}`,
    },
    
    // Offering endpoints
    OFFERINGS: {
      LIST: '/offerings',
      FEATURED: '/offerings/featured',
      DETAIL: (id: number) => `/offerings/${id}`,
      BY_SLUG: (slug: string) => `/offerings/slug/${slug}`,
      BY_TEACHER: (teacherId: number) => `/offerings/teacher/${teacherId}`,
      BY_SUBJECT: (subjectId: number) => `/offerings/subject/${subjectId}`,
      CREATE: '/teachers/offerings',
      UPDATE: (id: number) => `/teachers/offerings/${id}`,
      DELETE: (id: number) => `/teachers/offerings/${id}`,
      PUBLISH: (id: number) => `/teachers/offerings/${id}/publish`,
      UNPUBLISH: (id: number) => `/teachers/offerings/${id}/unpublish`,
      ENROLL: (id: number) => `/offerings/${id}/enroll`,
      ENROLLMENTS: '/student/enrollments',
    },
    
    // Certificate endpoints
    CERTIFICATES: {
      APPROVED: '/certificates/approved',
      LIST: '/certificates',
      CREATE: '/certificates',
      UPDATE: (id: number) => `/certificates/${id}`,
      DELETE: (id: number) => `/certificates/${id}`,
      ADMIN_LIST: '/certificates/admin',
      ADMIN_UPDATE_STATUS: (id: number) => `/certificates/admin/${id}/status`,
      ADMIN_DELETE: (id: number) => `/certificates/admin/${id}`,
    },
    
    // Health check
    HEALTH: '/health',
  },
} as const;

// Helper function to build full URL
export const buildApiUrl = (endpoint: string): string => {
  return `${API_CONFIG.BASE_URL}${endpoint}`;
};

// Helper function to build query string
export const buildQueryString = (params: Record<string, any>): string => {
  const searchParams = new URLSearchParams();
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.append(key, value.toString());
    }
  });
  
  return searchParams.toString();
};
