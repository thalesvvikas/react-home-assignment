interface ApiConfig {
  baseURL: string;
  timeout: number;
}

class ApiClient {
  private config: ApiConfig;
  private requestInterceptors: Array<(config: RequestInit) => RequestInit> = [];
  private responseInterceptors: Array<(response: Response) => Response> = [];

  constructor(config: ApiConfig) {
    this.config = config;
  }

  addRequestInterceptor(interceptor: (config: RequestInit) => RequestInit) {
    this.requestInterceptors.push(interceptor);
  }

  addResponseInterceptor(interceptor: (response: Response) => Response) {
    this.responseInterceptors.push(interceptor);
  }

  async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    let config: RequestInit = {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    };

    // Apply request interceptors
    this.requestInterceptors.forEach((interceptor) => {
      config = interceptor(config);
    });

    const url = `${this.config.baseURL}${endpoint}`;

    try {
      let response = await fetch(url, config);

      // Apply response interceptors
      this.responseInterceptors.forEach((interceptor) => {
        response = interceptor(response);
      });

      if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.message || `HTTP ${response.status}: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  get<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'GET' });
  }
}

export const apiClient = new ApiClient({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 10000,
});

// Add request logging interceptor
apiClient.addRequestInterceptor((config) => {
  console.log('[API Request]', config);
  return config;
});

// Add response logging interceptor
apiClient.addResponseInterceptor((response) => {
  console.log('[API Response]', response.status, response.statusText);
  return response;
});
