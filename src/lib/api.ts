/**
 * Configuración del cliente HTTP base con Axios
 * Incluye interceptores para manejo de errores y headers
 */

import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios";

// Configuración base del cliente
const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://api.restaurant.com/v1";
const API_TIMEOUT = 10000; // 10 segundos

/**
 * Instancia de Axios configurada
 */
export const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

/**
 * Interceptor para requests
 */
const requestInterceptor = (config: AxiosRequestConfig) => {
  // Agregar token de autenticación si existe
  const token = localStorage.getItem("authToken");
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  // Log de requests en desarrollo
  if (process.env.NODE_ENV === "development") {
    console.log(
      `🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`
    );
  }

  return config;
};

/**
 * Interceptor para responses exitosos
 */
const responseSuccessInterceptor = (response: AxiosResponse) => {
  // Log de responses en desarrollo
  if (process.env.NODE_ENV === "development") {
    console.log(`✅ API Response: ${response.status} ${response.config.url}`);
  }

  return response;
};

/**
 * Interceptor para responses con error
 */
const responseErrorInterceptor = (error: any) => {
  // Log de errores en desarrollo
  if (process.env.NODE_ENV === "development") {
    console.error(`❌ API Error:`, error);
  }

  // Manejo de errores específicos
  if (error.response) {
    // Error de respuesta del servidor
    const { status, data } = error.response;

    switch (status) {
      case 401:
        // No autorizado - limpiar token y redirigir
        localStorage.removeItem("authToken");
        if (typeof window !== "undefined") {
          window.location.href = "/login";
        }
        break;
      case 403:
        // Prohibido
        console.error("Acceso prohibido:", data.message);
        break;
      case 404:
        // No encontrado
        console.error("Recurso no encontrado:", data.message);
        break;
      case 500:
        // Error interno del servidor
        console.error("Error interno del servidor:", data.message);
        break;
      default:
        console.error("Error de API:", data.message);
    }
  } else if (error.request) {
    // Error de red
    console.error("Error de red:", error.message);
  } else {
    // Otro tipo de error
    console.error("Error:", error.message);
  }

  return Promise.reject(error);
};

/**
 * Configurar interceptores
 */
export const setupInterceptors = () => {
  // Interceptor de requests
  apiClient.interceptors.request.use(requestInterceptor, (error) =>
    Promise.reject(error)
  );

  // Interceptor de responses
  apiClient.interceptors.response.use(
    responseSuccessInterceptor,
    responseErrorInterceptor
  );
};

// Configurar interceptores automáticamente
setupInterceptors();

/**
 * Utilidades para manejo de errores
 */
export const isNetworkError = (error: any): boolean => {
  return !error.response && error.request;
};

export const isTimeoutError = (error: any): boolean => {
  return error.code === "ECONNABORTED" && error.message.includes("timeout");
};

export const isServerError = (error: any): boolean => {
  return error.response && error.response.status >= 500;
};

export const isClientError = (error: any): boolean => {
  return (
    error.response &&
    error.response.status >= 400 &&
    error.response.status < 500
  );
};

/**
 * Función helper para hacer requests con retry automático
 */
export const requestWithRetry = async <T>(
  requestFn: () => Promise<T>,
  maxRetries: number = 3,
  delay: number = 1000
): Promise<T> => {
  let lastError: any;

  for (let i = 0; i < maxRetries; i++) {
    try {
      return await requestFn();
    } catch (error) {
      lastError = error;

      // Solo reintentar en errores de red o timeout
      if (isNetworkError(error) || isTimeoutError(error)) {
        if (i < maxRetries - 1) {
          await new Promise((resolve) => setTimeout(resolve, delay * (i + 1)));
          continue;
        }
      }

      throw error;
    }
  }

  throw lastError;
};
