// API Service for Osto Cybersecurity Frontend

// Define the base URL for API requests
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Demo Request Data Interface
export interface DemoRequestData {
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  employees?: string;
  phone?: string;
  interests: {
    endpoint: boolean;
    network: boolean;
    cloud: boolean;
    compliance: boolean;
  };
}

// Demo Request Response Interface
export interface DemoRequestResponse {
  success: boolean;
  message: string;
  data?: any;
  error?: string;
}

// Demo Service
export const demoService = {
  /**
   * Submit a demo request to the backend
   * @param data The demo request data
   * @returns Promise with the response
   */
  submitDemoRequest: async (data: DemoRequestData): Promise<DemoRequestResponse> => {
    try {
      const response = await fetch(`${API_BASE_URL}/demo`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Failed to submit demo request');
      }

      return result;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  },

  /**
   * Get all demo requests (for admin purposes)
   * @returns Promise with the response
   */
  getAllDemoRequests: async (): Promise<DemoRequestResponse> => {
    try {
      const response = await fetch(`${API_BASE_URL}/demo`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Failed to fetch demo requests');
      }

      return result;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  },
};