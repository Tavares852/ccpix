const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}

class ApiClient {
  private baseURL: string;
  private token: string | null = null;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
    // Recuperar token do localStorage se disponível
    if (typeof window !== 'undefined') {
      this.token = localStorage.getItem('auth_token');
    }
  }

  setToken(token: string) {
    this.token = token;
    if (typeof window !== 'undefined') {
      localStorage.setItem('auth_token', token);
    }
  }

  clearToken() {
    this.token = null;
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_token');
    }
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseURL}${endpoint}`;
    
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string>),
    };

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`;
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      const data = await response.json();

      if (!response.ok) {
        return { error: data.error || 'Erro na requisição' };
      }

      return { data };
    } catch (error) {
      return { error: 'Erro de conexão com o servidor' };
    }
  }

  // Métodos de autenticação
  async register(userData: { username: string; email: string; password: string }) {
    return this.request<{ token: string; user: any }>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async login(credentials: { email: string; password: string }) {
    return this.request<{ token: string; user: any }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  async getProfile() {
    return this.request<any>('/api/auth/me');
  }

  // Métodos de cartões
  async getCards(filters?: { type?: string; brand?: string }) {
    const params = new URLSearchParams();
    if (filters?.type) params.append('type', filters.type);
    if (filters?.brand) params.append('brand', filters.brand);
    
    const query = params.toString() ? `?${params.toString()}` : '';
    return this.request<any[]>(`/api/cards${query}`);
  }

  async getCard(id: string) {
    return this.request<any>(`/api/cards/${id}`);
  }

  async purchaseCard(cardId: string) {
    return this.request<any>('/api/cards/purchase', {
      method: 'POST',
      body: JSON.stringify({ card_id: cardId }),
    });
  }

  // Métodos de consultas
  async consultBin(binNumber: string) {
    return this.request<any>('/api/consultations/bin', {
      method: 'POST',
      body: JSON.stringify({ bin_number: binNumber }),
    });
  }

  async consultBalance(cardNumber: string) {
    return this.request<any>('/api/consultations/balance', {
      method: 'POST',
      body: JSON.stringify({ card_number: cardNumber }),
    });
  }

  async getConsultationHistory() {
    return this.request<any[]>('/api/consultations/history');
  }

  // Métodos de afiliados
  async joinAffiliateProgram() {
    return this.request<any>('/api/affiliates/join', {
      method: 'POST',
    });
  }

  async getAffiliateDashboard() {
    return this.request<any>('/api/affiliates/dashboard');
  }

  async requestWithdrawal(amount: number, pixKey: string) {
    return this.request<any>('/api/affiliates/withdraw', {
      method: 'POST',
      body: JSON.stringify({ amount, pix_key: pixKey }),
    });
  }

  // Métodos de pagamentos
  async addBalance(amount: number) {
    return this.request<any>('/api/payments/add_balance', {
      method: 'POST',
      body: JSON.stringify({ amount }),
    });
  }

  async getPaymentStatus(paymentId: string) {
    return this.request<any>(`/api/payments/status/${paymentId}`);
  }

  async getBalance() {
    return this.request<any>('/api/payments/balance');
  }

  async getPaymentHistory() {
    return this.request<any[]>('/api/payments/history');
  }

  // Métodos gerais
  async getStatistics() {
    return this.request<any>('/api/statistics');
  }

  async getTestimonials() {
    return this.request<any[]>('/api/testimonials');
  }

  async getAffiliateStats() {
    return this.request<any>('/api/affiliate-stats');
  }

  async getServices() {
    return this.request<any>('/api/services');
  }

  async getHowItWorks() {
    return this.request<any>('/api/how-it-works');
  }
}

export const apiClient = new ApiClient(API_BASE_URL);
export default apiClient;

