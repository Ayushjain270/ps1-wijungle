/**
 * Types for demo requests
 */

/**
 * Demo request interests
 */
export interface DemoInterests {
  endpoint: boolean;
  network: boolean;
  cloud: boolean;
  compliance: boolean;
}

/**
 * Demo request data
 */
export interface DemoRequest {
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  employees?: string;
  phone?: string;
  interests: DemoInterests;
  status?: string;
  createdAt?: Date;
}

/**
 * Demo request response
 */
export interface DemoRequestResponse {
  success: boolean;
  message?: string;
  data?: DemoRequest;
  error?: string;
}

/**
 * Demo requests list response
 */
export interface DemoRequestsListResponse {
  success: boolean;
  count?: number;
  data?: DemoRequest[];
  error?: string;
}