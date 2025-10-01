/**
 * Esquemas Zod para validación de datos
 * Basados en la especificación OpenAPI
 */

import { z } from "zod";

/**
 * Schema para OrderStatus
 */
export const orderStatusSchema = z.enum([
  "pending",
  "preparing",
  "ready",
  "delivered",
  "cancelled",
]);

/**
 * Schema para Priority
 */
export const prioritySchema = z.enum(["low", "normal", "high", "urgent"]);

/**
 * Schema para Dish
 */
export const dishSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  quantity: z.number().int().positive(),
  price: z.number().positive().optional(),
  specialInstructions: z.string().optional(),
});

/**
 * Schema para Order
 */
export const orderSchema = z.object({
  id: z.string().min(1),
  table: z.number().int().positive(),
  dishes: z.array(dishSchema),
  orderTime: z.string().datetime(),
  status: orderStatusSchema,
  priority: prioritySchema,
  priorityOrder: z.number().int().positive(),
  customerNotes: z.string().optional(),
  estimatedTime: z.number().int().nonnegative().optional(),
});

/**
 * Schema para OrderFilters
 */
export const orderFiltersSchema = z.object({
  status: orderStatusSchema.optional(),
  table: z.number().int().positive().optional(),
  priority: prioritySchema.optional(),
  startTime: z.string().datetime().optional(),
  endTime: z.string().datetime().optional(),
  sortBy: z.enum(["orderTime", "priority", "table", "status"]).optional(),
  sortOrder: z.enum(["asc", "desc"]).optional(),
  limit: z.number().int().positive().max(100).optional(),
  offset: z.number().int().nonnegative().optional(),
});

/**
 * Schema para UpdatePriorityRequest
 */
export const updatePriorityRequestSchema = z.object({
  orderPriorities: z
    .array(
      z.object({
        orderId: z.string().min(1),
        priorityOrder: z.number().int().positive(),
      })
    )
    .min(1),
});

/**
 * Schema genérico para ApiResponse
 */
export const apiResponseSchema = <T extends z.ZodType>(dataSchema: T) =>
  z.object({
    data: dataSchema,
    success: z.boolean(),
    message: z.string().optional(),
    total: z.number().int().nonnegative().optional(),
    limit: z.number().int().positive().optional(),
    offset: z.number().int().nonnegative().optional(),
  });

/**
 * Schema para ErrorResponse
 */
export const errorResponseSchema = z.object({
  error: z.string().min(1),
  message: z.string().min(1),
  details: z.record(z.string(), z.any()).optional(),
});
