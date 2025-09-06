// Base types
export interface BaseEntity {
  id: number;
  created_at: string;
  updated_at: string;
}

// User types
export type UserRole = 'student' | 'teacher' | 'admin';

export interface User extends BaseEntity {
  role: UserRole | { name: string };
  name: string;
  email: string;
  phone?: string;
  avatar_url?: string;
  avatarUrl?: string;
}

// Teacher types
export type TeacherStatus = 'pending' | 'approved' | 'rejected';

export interface Teacher extends BaseEntity {
  userId: number;
  bio?: string;
  yearsExperience?: number;
  baseRate?: number;
  status: TeacherStatus;
  user?: User;
  subjects?: Subject[];
  timeblocks?: TimeBlock[];
  offerings?: Offering[];
  certificates?: Certificate[];
  reviews?: Review[];
  _count?: {
    offerings: number;
    certificates: number;
    reviews: number;
  };
}

export interface TimeBlock {
  id: number;
  weekday: number;
  startHour: number;
  endHour: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Certificate extends BaseEntity {
  title: string;
  issuer: string;
  issueDate?: string;
  expiryDate?: string;
  credentialId?: string;
  credentialUrl?: string;
}

export interface Review extends BaseEntity {
  rating: number;
  comment: string;
  student: {
    name: string;
    avatarUrl?: string;
  };
}

// Subject types
export type SubjectLevel = 'beginner' | 'intermediate' | 'advanced';

export interface Subject extends BaseEntity {
  name: string;
  slug: string;
  parent_id?: number;
  is_active: boolean;
  parent?: Subject;
  children?: Subject[];
}

export interface TeacherSubject {
  teacher_id: number;
  subject_id: number;
  level: SubjectLevel;
  years_experience?: number;
  created_at: string;
  subject?: Subject;
}

// Certificate types
export type CertificateStatus = 'pending' | 'approved' | 'rejected';

export interface Certificate extends BaseEntity {
  teacher_id: number;
  title: string;
  issuer: string;
  issue_date?: string;
  expiry_date?: string;
  credential_id?: string;
  credential_url?: string;
  file_url?: string;
  status: CertificateStatus;
  teacher?: Teacher;
}

// Offering types
export type PricingModel = 'package' | 'per_session';
export type OfferingStatus = 'draft' | 'pending_review' | 'published' | 'unlisted';

export interface Offering extends BaseEntity {
  teacherId: number;
  title: string;
  tagline?: string;
  subjectId: number;
  level: SubjectLevel;
  pricingModel: PricingModel;
  price: number;
  currency: string;
  sessionsCount: number;
  minutesPerSession: number;
  trialAvailable: boolean;
  trialPrice?: number;
  outcomes: string[];
  targetAudience?: string;
  prerequisites?: string;
  syllabusShort: string[];
  coverUrl?: string;
  status: OfferingStatus;
  slug: string;
  teacher?: Teacher;
  subject?: Subject;
  _count?: {
    enrollments: number;
  };
}

// Enrollment types
export type EnrollmentStatus = 'pending' | 'active' | 'completed' | 'cancelled';

export interface OfferingEnrollment extends BaseEntity {
  offering_id: number;
  student_id: number;
  status: EnrollmentStatus;
  offering?: Offering;
  student?: User;
}

// Session types
export type SessionStatus = 'requested' | 'confirmed' | 'completed' | 'cancelled';

export interface Session extends BaseEntity {
  teacher_id: number;
  student_id?: number;
  offering_id?: number;
  title: string;
  scheduled_time?: string;
  duration_minutes: number;
  status: SessionStatus;
  meet_link?: string;
  notes?: string;
  teacher?: Teacher;
  student?: User;
  offering?: Offering;
}

// Payment types
export type PaymentStatus = 'pending' | 'paid' | 'refunded' | 'failed';
export type PaymentProvider = 'vietqr' | 'payos' | 'vnpay';

export interface Payment extends BaseEntity {
  student_id: number;
  teacher_id: number;
  offering_id?: number;
  session_id?: number;
  amount: number;
  status: PaymentStatus;
  provider: PaymentProvider;
  transaction_ref?: string;
  raw_payload?: Record<string, any>;
  student?: User;
  teacher?: Teacher;
  offering?: Offering;
  session?: Session;
}

// Review types
export interface Review extends BaseEntity {
  student_id: number;
  teacher_id: number;
  rating: number;
  comment?: string;
  student?: User;
  teacher?: Teacher;
}

// Notification types
export interface Notification extends BaseEntity {
  user_id: number;
  type: string;
  data: Record<string, any>;
  read_at?: string;
  user?: User;
}

// API Response types
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
  error?: {
    message: string;
    statusCode: number;
  };
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    total_pages: number;
  };
}

// Filter types
export interface TeacherFilters {
  subject_id?: number;
  level?: SubjectLevel;
  min_price?: number;
  max_price?: number;
  search?: string;
}

export interface OfferingFilters {
  subject_id?: number;
  level?: SubjectLevel;
  min_price?: number;
  max_price?: number;
  status?: OfferingStatus;
  search?: string;
  teacher_id?: number;
}
