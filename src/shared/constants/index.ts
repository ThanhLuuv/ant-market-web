export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  OTP_VERIFICATION: '/otp-verification',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',
  PROFILE: '/profile',
  DASHBOARD: '/dashboard',
  
  // Student routes
  STUDENT: {
    DASHBOARD: '/student/dashboard',
    TEACHERS: '/student/teachers',
    TEACHER_PROFILE: '/student/teachers/:id',
    OFFERINGS: '/student/offerings',
    OFFERING_DETAIL: '/student/offerings/:id',
    SESSIONS: '/student/sessions',
    PAYMENTS: '/student/payments',
  },
  
  // Teacher routes
  TEACHER: {
    DASHBOARD: '/teacher/dashboard',
    PROFILE: '/teacher/profile',
    OFFERINGS: '/teacher/offerings',
    OFFERING_CREATE: '/teacher/offerings/create',
    OFFERING_EDIT: '/teacher/offerings/:id/edit',
    CERTIFICATES: '/teacher/certificates',
    SESSIONS: '/teacher/sessions',
    EARNINGS: '/teacher/earnings',
  },
  
  // Admin routes
  ADMIN: {
    DASHBOARD: '/admin/dashboard',
    TEACHERS: '/admin/teachers',
    CERTIFICATES: '/admin/certificates',
    OFFERINGS: '/admin/offerings',
    PAYMENTS: '/admin/payments',
    SESSIONS: '/admin/sessions',
  },
} as const;

export const USER_ROLES = {
  STUDENT: 'student',
  TEACHER: 'teacher',
  ADMIN: 'admin',
} as const;

export const TEACHER_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
} as const;

export const SUBJECT_LEVELS = {
  BEGINNER: 'beginner',
  INTERMEDIATE: 'intermediate',
  ADVANCED: 'advanced',
} as const;

export const SUBJECT_LEVEL_LABELS = {
  [SUBJECT_LEVELS.BEGINNER]: 'Cơ bản',
  [SUBJECT_LEVELS.INTERMEDIATE]: 'Trung cấp',
  [SUBJECT_LEVELS.ADVANCED]: 'Nâng cao',
} as const;

export const CERTIFICATE_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
} as const;

export const OFFERING_STATUS = {
  DRAFT: 'draft',
  PENDING_REVIEW: 'pending_review',
  PUBLISHED: 'published',
  UNLISTED: 'unlisted',
} as const;

export const OFFERING_STATUS_LABELS = {
  [OFFERING_STATUS.DRAFT]: 'Bản nháp',
  [OFFERING_STATUS.PENDING_REVIEW]: 'Chờ duyệt',
  [OFFERING_STATUS.PUBLISHED]: 'Đã xuất bản',
  [OFFERING_STATUS.UNLISTED]: 'Ẩn',
} as const;

export const SESSION_STATUS = {
  REQUESTED: 'requested',
  CONFIRMED: 'confirmed',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
} as const;

export const SESSION_STATUS_LABELS = {
  [SESSION_STATUS.REQUESTED]: 'Đã yêu cầu',
  [SESSION_STATUS.CONFIRMED]: 'Đã xác nhận',
  [SESSION_STATUS.COMPLETED]: 'Hoàn thành',
  [SESSION_STATUS.CANCELLED]: 'Đã hủy',
} as const;

export const PAYMENT_STATUS = {
  PENDING: 'pending',
  PAID: 'paid',
  REFUNDED: 'refunded',
  FAILED: 'failed',
} as const;

export const PAYMENT_STATUS_LABELS = {
  [PAYMENT_STATUS.PENDING]: 'Chờ thanh toán',
  [PAYMENT_STATUS.PAID]: 'Đã thanh toán',
  [PAYMENT_STATUS.REFUNDED]: 'Đã hoàn tiền',
  [PAYMENT_STATUS.FAILED]: 'Thanh toán thất bại',
} as const;

export const PAYMENT_PROVIDERS = {
  VIETQR: 'vietqr',
  PAYOS: 'payos',
  VNPAY: 'vnpay',
} as const;

export const PAYMENT_PROVIDER_LABELS = {
  [PAYMENT_PROVIDERS.VIETQR]: 'VietQR',
  [PAYMENT_PROVIDERS.PAYOS]: 'PayOS',
  [PAYMENT_PROVIDERS.VNPAY]: 'VNPay',
} as const;

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 12,
  MAX_LIMIT: 100,
} as const;

export const FILE_UPLOAD = {
  MAX_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'],
} as const;

export const VALIDATION = {
  PASSWORD_MIN_LENGTH: 8,
  NAME_MIN_LENGTH: 2,
  NAME_MAX_LENGTH: 160,
  BIO_MAX_LENGTH: 1000,
  TITLE_MAX_LENGTH: 160,
  TAGLINE_MAX_LENGTH: 180,
  OUTCOMES_MIN_COUNT: 3,
  OUTCOMES_MAX_COUNT: 6,
  SYLLABUS_MIN_COUNT: 3,
  SYLLABUS_MAX_COUNT: 10,
} as const;
