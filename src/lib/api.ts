const DEFAULT_API_BASE_URL = "http://oxygenia-frontend-analise-aprov-estudos:8080/aprovia/api"

export function getApiBaseUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
  
  if (envUrl) {
    return envUrl.replace(/\/$/, "");
  }
  return DEFAULT_API_BASE_URL;
}

/**
 * @param endpoint 
 * @returns 
 */
export function getApiUrl(endpoint: string): string {
  const baseUrl = getApiBaseUrl();
  const normalizedEndpoint = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  return `${baseUrl}${normalizedEndpoint}`;
}

