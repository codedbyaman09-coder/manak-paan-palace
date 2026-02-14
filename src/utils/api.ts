/**
 * API utility functions for making HTTP requests
 */

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  headers?: Record<string, string>;
  body?: any;
  params?: Record<string, any>;
}

export async function apiRequest(
  endpoint: string,
  options: RequestOptions = {}
): Promise<any> {
  const { method = 'GET', headers = {}, body, params } = options;

  const url = new URL(endpoint, process.env.NEXT_PUBLIC_API_URL);

  // Add query parameters
  if (params) {
    Object.keys(params).forEach((key) => {
      url.searchParams.append(key, params[key]);
    });
  }

  const defaultHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  // Add JWT token if available
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token) {
      defaultHeaders['Authorization'] = `Bearer ${token}`;
    }
  }

  const finalHeaders = { ...defaultHeaders, ...headers };

  const requestInit: RequestInit = {
    method,
    headers: finalHeaders,
  };

  if (body && method !== 'GET') {
    requestInit.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(url.toString(), requestInit);

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || `API Error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API Request Error:', error);
    throw error;
  }
}

export async function GET(endpoint: string, options: RequestOptions = {}) {
  return apiRequest(endpoint, { ...options, method: 'GET' });
}

export async function POST(endpoint: string, body?: any, options: RequestOptions = {}) {
  return apiRequest(endpoint, { ...options, method: 'POST', body });
}

export async function PUT(endpoint: string, body?: any, options: RequestOptions = {}) {
  return apiRequest(endpoint, { ...options, method: 'PUT', body });
}

export async function DELETE(endpoint: string, options: RequestOptions = {}) {
  return apiRequest(endpoint, { ...options, method: 'DELETE' });
}

export async function PATCH(endpoint: string, body?: any, options: RequestOptions = {}) {
  return apiRequest(endpoint, { ...options, method: 'PATCH', body });
}
