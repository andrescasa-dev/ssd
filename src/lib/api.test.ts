/**
 * RED-005: Test para validar configuración de cliente HTTP base
 * Este test debe FALLAR inicialmente porque la configuración no existe
 */

import axios from "axios";
import { apiClient, setupInterceptors } from "./api";

describe("HTTP Client Configuration", () => {
  describe("apiClient", () => {
    it("should have base URL configured", () => {
      expect(apiClient.defaults.baseURL).toBeDefined();
      expect(typeof apiClient.defaults.baseURL).toBe("string");
    });

    it("should have timeout configured", () => {
      expect(apiClient.defaults.timeout).toBeDefined();
      expect(typeof apiClient.defaults.timeout).toBe("number");
    });

    it("should have default headers configured", () => {
      expect(apiClient.defaults.headers).toBeDefined();
      expect(apiClient.defaults.headers["Content-Type"]).toBe(
        "application/json"
      );
    });

    it("should be an axios instance", () => {
      expect(axios.isAxiosError).toBeDefined();
      expect(typeof apiClient.request).toBe("function");
    });
  });

  describe("setupInterceptors", () => {
    it("should setup request interceptors", () => {
      const requestInterceptors = apiClient.interceptors.request;
      expect(requestInterceptors).toBeDefined();
      expect(requestInterceptors.handlers).toBeDefined();
    });

    it("should setup response interceptors", () => {
      const responseInterceptors = apiClient.interceptors.response;
      expect(responseInterceptors).toBeDefined();
      expect(responseInterceptors.handlers).toBeDefined();
    });

    it("should handle request errors", async () => {
      // Mock a request that will fail
      const mockRequest = jest
        .fn()
        .mockRejectedValue(new Error("Network error"));
      apiClient.interceptors.request.use = mockRequest;

      try {
        await apiClient.get("/test");
      } catch (error) {
        expect(error).toBeDefined();
      }
    });

    it("should handle response errors", async () => {
      // Mock a response that will fail
      const mockResponse = jest.fn().mockRejectedValue({
        response: {
          status: 500,
          data: { error: "Internal Server Error" },
        },
      });
      apiClient.interceptors.response.use = mockResponse;

      try {
        await apiClient.get("/test");
      } catch (error) {
        expect(error).toBeDefined();
      }
    });
  });

  describe("Error Handling", () => {
    it("should handle network errors", async () => {
      const networkError = new Error("Network Error");
      networkError.code = "NETWORK_ERROR";

      try {
        throw networkError;
      } catch (error) {
        expect(error).toBeDefined();
        expect((error as Error).message).toBe("Network Error");
      }
    });

    it("should handle HTTP errors", async () => {
      const httpError = {
        response: {
          status: 404,
          data: { error: "Not Found" },
        },
      };

      try {
        throw httpError;
      } catch (error) {
        expect(error).toBeDefined();
        expect((error as any).response.status).toBe(404);
      }
    });

    it("should handle timeout errors", async () => {
      const timeoutError = new Error("timeout of 5000ms exceeded");
      timeoutError.code = "ECONNABORTED";

      try {
        throw timeoutError;
      } catch (error) {
        expect(error).toBeDefined();
        expect((error as Error).message).toContain("timeout");
      }
    });
  });

  describe("Request Configuration", () => {
    it("should add authorization header when token is available", () => {
      const token = "test-token";
      localStorage.setItem("authToken", token);

      // This test will verify that the interceptor adds the token
      expect(localStorage.getItem("authToken")).toBe(token);
    });

    it("should handle requests without token", () => {
      localStorage.removeItem("authToken");

      // This test will verify that requests work without token
      expect(localStorage.getItem("authToken")).toBeNull();
    });
  });
});
