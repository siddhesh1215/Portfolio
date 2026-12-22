/**
 * Centralized HTTP API Client
 * Reads VITE_API_BASE_URL from Vite environment variables so components never hardcode URLs.
 */
const RAW_BASE_URL: string = (import.meta.env.VITE_API_BASE_URL ?? '').trim();

export const API_BASE_URL = RAW_BASE_URL.replace(/\/+$/, '');

export const isApiConfigured = (): boolean => API_BASE_URL.length > 0;

export class ApiError extends Error {
  status?: number;
  fieldErrors?: Record<string, string>;

  constructor(
    message: string,
    status?: number,
    fieldErrors?: Record<string, string>
  ) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

export async function apiRequest<TResponse>(
  endpoint: string,
  options: RequestInit = {}
): Promise<TResponse> {
  if (!API_BASE_URL) {
    throw new ApiError(
      'Backend API URL is not configured. Set VITE_API_BASE_URL in your .env file.'
    );
  }

  const normalizedPath = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const url = `${API_BASE_URL}${normalizedPath}`;

  let response: Response;
  try {
    response = await fetch(url, {
      ...options,
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });
  } catch {
    throw new ApiError(
      'Unable to reach the backend server. Please make sure the Spring Boot backend is running and try again, or email siddheshkatale1215@gmail.com directly.'
    );
  }

  const contentType = response.headers.get('content-type') ?? '';
  let parsed: Record<string, unknown> | null = null;
  if (contentType.includes('application/json')) {
    try {
      parsed = (await response.json()) as Record<string, unknown>;
    } catch {
      parsed = null;
    }
  }

  if (!response.ok) {
    const message =
      (typeof parsed?.message === 'string' && parsed.message) ||
      `Request failed with HTTP status ${response.status}.`;
    const errors =
      parsed?.errors && typeof parsed.errors === 'object'
        ? (parsed.errors as Record<string, string>)
        : undefined;
    throw new ApiError(message, response.status, errors);
  }

  return parsed as TResponse;
}
