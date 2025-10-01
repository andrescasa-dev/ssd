/**
 * Types Base para el sistema de gestión de pedidos
 * Basados en la especificación OpenAPI
 */

/**
 * Estados posibles de un pedido
 */
export type OrderStatus =
  | "pending"
  | "preparing"
  | "ready"
  | "delivered"
  | "cancelled";

/**
 * Niveles de prioridad de un pedido
 */
export type Priority = "low" | "normal" | "high" | "urgent";

/**
 * Representación de un platillo en un pedido
 */
export interface Dish {
  id: string;
  name: string;
  quantity: number;
  price?: number;
  specialInstructions?: string;
}

/**
 * Representación de un pedido
 */
export interface Order {
  id: string;
  table: number;
  dishes: Dish[];
  orderTime: string;
  status: OrderStatus;
  priority: Priority;
  priorityOrder: number;
  customerNotes?: string;
  estimatedTime?: number;
}

/**
 * Filtros para consultar pedidos
 */
export interface OrderFilters {
  status?: OrderStatus;
  table?: number;
  priority?: Priority;
  startTime?: string;
  endTime?: string;
  sortBy?: "orderTime" | "priority" | "table" | "status";
  sortOrder?: "asc" | "desc";
  limit?: number;
  offset?: number;
}

/**
 * Respuesta genérica de la API
 */
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  total?: number;
  limit?: number;
  offset?: number;
}

/**
 * Respuesta de error de la API
 */
export interface ErrorResponse {
  error: string;
  message: string;
  details?: Record<string, any>;
}
