import { ApiConfig } from '../types/auth';

// API Configuration - Update with your backend server URL
const API_CONFIG: ApiConfig = {
  baseURL: 'http://192.168.0.155:8080', // Replace with your backend URL
  timeout: 10000, // 10 seconds
};

export class ApiClient {
  private baseURL: string;
  private timeout: number;

  constructor(config: ApiConfig = API_CONFIG) {
    this.baseURL = config.baseURL;
    this.timeout = config.timeout || 10000;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;

    const config: RequestInit = {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    };

    // Add timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);
    config.signal = controller.signal;

    try {
      const response = await fetch(url, config);
      clearTimeout(timeoutId);

      // Parse the response
      const data = await response.json();

      // Handle backend's custom response structure
      if (data && typeof data === 'object' && 'status' in data) {
        // Check if status indicates an error
        if (data.status === 'UNAUTHORIZED') {
          throw new Error('UNAUTHORIZED');
        } else if (data.status === 'INTERNAL_SERVER_ERROR') {
          throw new Error('INTERNAL_SERVER_ERROR');
        } else if (data.status === 'BAD_REQUEST') {
          throw new Error('BAD_REQUEST');
        }
        // For OK status, return the data as-is
        return data as T;
      }

      // If response is not OK and doesn't have custom structure
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      return data as T;
    } catch (error) {
      clearTimeout(timeoutId);
      if (error instanceof Error) {
        if (error.name === 'AbortError') {
          throw new Error('Request timeout');
        }
        throw error;
      }
      throw new Error('Network error occurred');
    }
  }

  async get<T>(endpoint: string, token?: string): Promise<T> {
    const headers: HeadersInit = {};
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    return this.request<T>(endpoint, {
      method: 'GET',
      headers,
    });
  }

  async post<T>(endpoint: string, data: any, token?: string): Promise<T> {
    const headers: HeadersInit = {};
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    return this.request<T>(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify(data),
    });
  }

  async put<T>(endpoint: string, data: any, token?: string): Promise<T> {
    const headers: HeadersInit = {};
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    return this.request<T>(endpoint, {
      method: 'PUT',
      headers,
      body: JSON.stringify(data),
    });
  }

  async delete<T>(endpoint: string, token?: string): Promise<T> {
    const headers: HeadersInit = {};
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    return this.request<T>(endpoint, {
      method: 'DELETE',
      headers,
    });
  }
}

// Export singleton instance
export const apiClient = new ApiClient();