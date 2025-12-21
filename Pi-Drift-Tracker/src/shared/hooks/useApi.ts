import { useCallback } from 'react';
import { apiClient } from '@/shared/api/client';

export const useApi = () => {
  const get = useCallback(<T,>(url: string) => apiClient.get<T>(url), []);
  return { get };
};
