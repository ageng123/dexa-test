import axios, { AxiosInstance, CreateAxiosDefaults } from 'axios';
import axiosRetry from 'axios-retry';
import { setupCache } from 'axios-cache-interceptor';

export interface AxiosFactoryOptions extends CreateAxiosDefaults {
  cacheTTL?: number; // optional custom cache time in ms
  retries?: number;  // optional retry count
}

export function createAxiosInstance(options: any): AxiosInstance {
  const baseAxios = axios.create({
    timeout: 10000,
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  // Retry setup
  axiosRetry(baseAxios, {
    retries: options.retries ?? 3,
    retryDelay: axiosRetry.exponentialDelay,
    retryCondition: (error) =>
        axiosRetry.isNetworkError(error) ||
        axiosRetry.isRetryableError(error) ||
        error?.response?.status != undefined && error?.response?.status >= 500,
  });
  baseAxios.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          if (typeof options.onUnauthorized === "function") {
            options.onUnauthorized(error);
          }
        }
        return Promise.reject(error);
      }
  )
  // Cache setup
  return setupCache(baseAxios, {
    ttl: options.cacheTTL ?? 1000 * 60 * 5, // default 5 min
    interpretHeader: false,
  });
}
