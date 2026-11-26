import axios from 'axios';
import { BASE_URL, PATH } from './config';
import type { ApiError } from '../types';

export const api = axios.create({ baseURL: BASE_URL, timeout: 15000 });

api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token && config.url !== PATH.login && config.url !== PATH.register) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(response => response, error => {
  const url = error.config?.url;
  if (error.response?.status === 401 && url !== PATH.login && url !== PATH.register) {
    localStorage.removeItem('token');
    window.location.assign('/login');
  }
  return Promise.reject(error);
});

export function getError(error: unknown) {
  if (axios.isAxiosError<ApiError>(error)) {
    return { status: error.response?.status, code: error.response?.data?.code,
      message: error.response?.data?.message || 'No se pudo conectar o completar la operación.' };
  }
  return { status: undefined, code: undefined, message: 'Ocurrió un error inesperado.' };
}
