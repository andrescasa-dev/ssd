/**
 * RED-004: Test para validar esquemas Zod
 * Este test debe FALLAR inicialmente porque los esquemas no existen
 */

import { z } from "zod";
import {
  orderSchema,
  dishSchema,
  orderFiltersSchema,
  updatePriorityRequestSchema,
  apiResponseSchema,
  errorResponseSchema,
} from "./common";

describe("Zod Schemas", () => {
  describe("dishSchema", () => {
    it("should validate valid dish data", () => {
      const validDish = {
        id: "DISH-001",
        name: "Pasta Carbonara",
        quantity: 2,
      };

      const result = dishSchema.safeParse(validDish);
      expect(result.success).toBe(true);
    });

    it("should validate dish with optional fields", () => {
      const validDish = {
        id: "DISH-001",
        name: "Pasta Carbonara",
        quantity: 2,
        price: 12.5,
        specialInstructions: "Sin gluten",
      };

      const result = dishSchema.safeParse(validDish);
      expect(result.success).toBe(true);
    });

    it("should reject invalid dish data", () => {
      const invalidDish = {
        id: "",
        name: "",
        quantity: -1,
      };

      const result = dishSchema.safeParse(invalidDish);
      expect(result.success).toBe(false);
    });

    it("should reject dish without required fields", () => {
      const invalidDish = {
        id: "DISH-001",
      };

      const result = dishSchema.safeParse(invalidDish);
      expect(result.success).toBe(false);
    });
  });

  describe("orderSchema", () => {
    it("should validate valid order data", () => {
      const validOrder = {
        id: "ORD-001",
        table: 5,
        dishes: [
          {
            id: "DISH-001",
            name: "Pasta Carbonara",
            quantity: 2,
          },
        ],
        orderTime: "2024-01-15T14:30:00Z",
        status: "pending",
        priority: "normal",
        priorityOrder: 1,
      };

      const result = orderSchema.safeParse(validOrder);
      expect(result.success).toBe(true);
    });

    it("should validate order with optional fields", () => {
      const validOrder = {
        id: "ORD-001",
        table: 5,
        dishes: [],
        orderTime: "2024-01-15T14:30:00Z",
        status: "pending",
        priority: "normal",
        priorityOrder: 1,
        customerNotes: "Sin cebolla",
        estimatedTime: 25,
      };

      const result = orderSchema.safeParse(validOrder);
      expect(result.success).toBe(true);
    });

    it("should reject order with invalid status", () => {
      const invalidOrder = {
        id: "ORD-001",
        table: 5,
        dishes: [],
        orderTime: "2024-01-15T14:30:00Z",
        status: "invalid",
        priority: "normal",
        priorityOrder: 1,
      };

      const result = orderSchema.safeParse(invalidOrder);
      expect(result.success).toBe(false);
    });

    it("should reject order with invalid priority", () => {
      const invalidOrder = {
        id: "ORD-001",
        table: 5,
        dishes: [],
        orderTime: "2024-01-15T14:30:00Z",
        status: "pending",
        priority: "invalid",
        priorityOrder: 1,
      };

      const result = orderSchema.safeParse(invalidOrder);
      expect(result.success).toBe(false);
    });

    it("should reject order with negative table number", () => {
      const invalidOrder = {
        id: "ORD-001",
        table: -1,
        dishes: [],
        orderTime: "2024-01-15T14:30:00Z",
        status: "pending",
        priority: "normal",
        priorityOrder: 1,
      };

      const result = orderSchema.safeParse(invalidOrder);
      expect(result.success).toBe(false);
    });
  });

  describe("orderFiltersSchema", () => {
    it("should validate valid filters", () => {
      const validFilters = {
        status: "pending",
        table: 5,
        priority: "high",
        startTime: "2024-01-15T00:00:00Z",
        endTime: "2024-01-15T23:59:59Z",
      };

      const result = orderFiltersSchema.safeParse(validFilters);
      expect(result.success).toBe(true);
    });

    it("should validate empty filters", () => {
      const emptyFilters = {};

      const result = orderFiltersSchema.safeParse(emptyFilters);
      expect(result.success).toBe(true);
    });

    it("should reject invalid status filter", () => {
      const invalidFilters = {
        status: "invalid",
      };

      const result = orderFiltersSchema.safeParse(invalidFilters);
      expect(result.success).toBe(false);
    });

    it("should reject negative table filter", () => {
      const invalidFilters = {
        table: -1,
      };

      const result = orderFiltersSchema.safeParse(invalidFilters);
      expect(result.success).toBe(false);
    });
  });

  describe("updatePriorityRequestSchema", () => {
    it("should validate valid priority update request", () => {
      const validRequest = {
        orderPriorities: [
          {
            orderId: "ORD-001",
            priorityOrder: 1,
          },
          {
            orderId: "ORD-002",
            priorityOrder: 2,
          },
        ],
      };

      const result = updatePriorityRequestSchema.safeParse(validRequest);
      expect(result.success).toBe(true);
    });

    it("should reject empty orderPriorities array", () => {
      const invalidRequest = {
        orderPriorities: [],
      };

      const result = updatePriorityRequestSchema.safeParse(invalidRequest);
      expect(result.success).toBe(false);
    });

    it("should reject invalid priorityOrder", () => {
      const invalidRequest = {
        orderPriorities: [
          {
            orderId: "ORD-001",
            priorityOrder: 0,
          },
        ],
      };

      const result = updatePriorityRequestSchema.safeParse(invalidRequest);
      expect(result.success).toBe(false);
    });
  });

  describe("apiResponseSchema", () => {
    it("should validate valid API response", () => {
      const validResponse = {
        data: { message: "Success" },
        success: true,
      };

      const schema = apiResponseSchema(z.object({ message: z.string() }));
      const result = schema.safeParse(validResponse);
      expect(result.success).toBe(true);
    });

    it("should validate response with optional fields", () => {
      const validResponse = {
        data: [],
        success: true,
        message: "Success",
        total: 0,
      };

      const schema = apiResponseSchema(z.array(z.any()));
      const result = schema.safeParse(validResponse);
      expect(result.success).toBe(true);
    });

    it("should reject response without required fields", () => {
      const invalidResponse = {
        data: [],
      };

      const schema = apiResponseSchema(z.array(z.any()));
      const result = schema.safeParse(invalidResponse);
      expect(result.success).toBe(false);
    });
  });

  describe("errorResponseSchema", () => {
    it("should validate valid error response", () => {
      const validError = {
        error: "INVALID_REQUEST",
        message: "Invalid request parameters",
      };

      const result = errorResponseSchema.safeParse(validError);
      expect(result.success).toBe(true);
    });

    it("should validate error with details", () => {
      const validError = {
        error: "INVALID_REQUEST",
        message: "Invalid request parameters",
        details: {
          field: "table",
          reason: "Invalid table number",
        },
      };

      const result = errorResponseSchema.safeParse(validError);
      expect(result.success).toBe(true);
    });

    it("should reject error without required fields", () => {
      const invalidError = {
        error: "INVALID_REQUEST",
      };

      const result = errorResponseSchema.safeParse(invalidError);
      expect(result.success).toBe(false);
    });
  });
});
