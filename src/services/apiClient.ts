export const API_BASE_URL = import.meta.env.VITE_API_URL ?? 'https://example.com/api';

export const API_ENDPOINTS = {
  health: `${API_BASE_URL}/health`,
};

export async function apiClient<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(path, {
    headers: {
      'Content-Type': 'application/json',
      ...(options?.headers ?? {}),
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  return (await response.json()) as T;
}
