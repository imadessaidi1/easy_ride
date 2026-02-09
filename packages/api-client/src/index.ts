import type { AuthRefreshRequest, AuthTokens } from '@easy-ride/shared-types';

type Fetcher = typeof fetch;

export class ApiClient {
  private accessToken: string | null = null;
  private refreshToken: string | null = null;
  private readonly fetcher: Fetcher;

  constructor(private readonly baseUrl: string, fetcher: Fetcher = fetch) {
    this.fetcher = fetcher;
  }

  setTokens(tokens: AuthTokens) {
    this.accessToken = tokens.accessToken;
    this.refreshToken = tokens.refreshToken;
  }

  async request<T>(path: string, init: RequestInit = {}): Promise<T> {
    const response = await this.fetchWithAuth(path, init);
    if (response.status === 401 && this.refreshToken) {
      await this.refresh();
      const retry = await this.fetchWithAuth(path, init);
      if (!retry.ok) {
        throw new Error(`Request failed after refresh: ${retry.status}`);
      }
      return retry.json() as Promise<T>;
    }
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }
    return response.json() as Promise<T>;
  }

  private async fetchWithAuth(path: string, init: RequestInit): Promise<Response> {
    const headers = new Headers(init.headers);
    if (this.accessToken) {
      headers.set('Authorization', `Bearer ${this.accessToken}`);
    }
    return this.fetcher(`${this.baseUrl}${path}`, {
      ...init,
      headers
    });
  }

  private async refresh() {
    if (!this.refreshToken) return;
    const payload: AuthRefreshRequest = { refreshToken: this.refreshToken };
    const response = await this.fetcher(`${this.baseUrl}/auth/refresh`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });
    if (!response.ok) {
      throw new Error('Refresh token invalid');
    }
    const data = (await response.json()) as AuthTokens;
    this.setTokens(data);
  }
}
