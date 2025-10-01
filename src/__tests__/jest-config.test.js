/**
 * @jest-environment jsdom
 */

import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

// Test que valida que Jest está configurado correctamente
describe("Jest Configuration", () => {
  it("should run tests successfully", () => {
    expect(true).toBe(true);
  });

  it("should have jsdom environment", () => {
    expect(typeof window).toBe("object");
    expect(typeof document).toBe("object");
  });

  it("should have React Testing Library available", () => {
    expect(typeof render).toBe("function");
    expect(typeof screen).toBe("object");
  });

  it("should have jest-dom matchers available", () => {
    // This test will fail if jest-dom is not properly configured
    const element = document.createElement("div");
    element.textContent = "Test content";
    document.body.appendChild(element);
    expect(element).toBeInTheDocument();
    document.body.removeChild(element);
  });
});

// Test que valida que los mocks de Next.js funcionan
describe("Next.js Mocks", () => {
  it("should mock next/router", () => {
    const { useRouter } = require("next/router");
    const router = useRouter();

    expect(router).toHaveProperty("push");
    expect(router).toHaveProperty("query");
    expect(typeof router.push).toBe("function");
  });

  it("should mock next/navigation", () => {
    const { useRouter } = require("next/navigation");
    const router = useRouter();

    expect(router).toHaveProperty("push");
    expect(router).toHaveProperty("replace");
    expect(typeof router.push).toBe("function");
  });
});

// Test que valida que los mocks globales funcionan
describe("Global Mocks", () => {
  it("should mock window.matchMedia", () => {
    expect(window.matchMedia).toBeDefined();
    expect(typeof window.matchMedia).toBe("function");

    const mediaQuery = window.matchMedia("(max-width: 768px)");
    expect(mediaQuery).toHaveProperty("matches");
    expect(mediaQuery).toHaveProperty("addEventListener");
  });

  it("should mock IntersectionObserver", () => {
    expect(global.IntersectionObserver).toBeDefined();
    expect(typeof global.IntersectionObserver).toBe("function");
  });

  it("should mock ResizeObserver", () => {
    expect(global.ResizeObserver).toBeDefined();
    expect(typeof global.ResizeObserver).toBe("function");
  });
});
