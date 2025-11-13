/**
 * Core Types - BarConnect
 * Tipos TypeScript globais baseados no schema do Prisma
 */

// Enums
export enum UserType {
  WORKER = 'WORKER',
  EMPLOYER = 'EMPLOYER',
}

export enum WorkerRole {
  BARTENDER = 'BARTENDER',
  WAITER = 'WAITER',
  BUSBOY = 'BUSBOY',
}

export enum JobStatus {
  OPEN = 'OPEN',
  CLOSED = 'CLOSED',
  CANCELLED = 'CANCELLED',
  EXPIRED = 'EXPIRED',
}

export enum ApplicationStatus {
  PENDING = 'PENDING',
  ACCEPTED = 'ACCEPTED',
  REJECTED = 'REJECTED',
  CANCELLED = 'CANCELLED',
}

// User Types
export interface User {
  id: string;
  email: string;
  name: string;
  phone: string;
  city: string;
  type: UserType;
  avatar?: string;
  workerRole?: WorkerRole;
  bio?: string;
  isAvailable?: boolean;
  establishmentName?: string;
  address?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserWithRating extends User {
  averageRating: number;
  totalRatings: number;
  completedJobs: number;
}

// Job Types
export interface Job {
  id: string;
  title: string;
  description: string;
  workerRole: WorkerRole;
  date: Date;
  location: string;
  city: string;
  value: number;
  numberOfVacancies: number;
  status: JobStatus;
  employerId: string;
  employer?: User;
  createdAt: Date;
  updatedAt: Date;
}

export interface JobWithApplications extends Job {
  applications: Application[];
  applicationsCount: number;
}

// Application Types
export interface Application {
  id: string;
  status: ApplicationStatus;
  jobId: string;
  job?: Job;
  workerId: string;
  worker?: User;
  createdAt: Date;
  updatedAt: Date;
}

// Rating Types
export interface Rating {
  id: string;
  score: number;
  comment?: string;
  punctuality?: number;
  professionalism?: number;
  quality?: number;
  fromUserId: string;
  fromUser?: User;
  toUserId: string;
  toUser?: User;
  createdAt: Date;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Auth Types
export interface AuthResponse {
  token: string;
  refreshToken: string;
  user: User;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
  phone: string;
  city: string;
  type: UserType;
  workerRole?: WorkerRole;
  establishmentName?: string;
}
