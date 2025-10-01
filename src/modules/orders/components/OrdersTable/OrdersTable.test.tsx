/**
 * RED-018: Test para validar componente OrdersTable (Compound Component)
 * Este test debe FALLAR inicialmente porque el componente no existe
 */

import React from "react";
import { render, screen } from "@testing-library/react";
import { OrdersTable } from "./OrdersTable";
import { Order } from "../../../../core/types";

// Mock data para testing
const mockOrders: Order[] = [
  {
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
  },
  {
    id: "ORD-002",
    table: 3,
    dishes: [
      {
        id: "DISH-002",
        name: "Pizza Margherita",
        quantity: 1,
      },
    ],
    orderTime: "2024-01-15T14:35:00Z",
    status: "preparing",
    priority: "high",
    priorityOrder: 2,
  },
];

describe("OrdersTable Component", () => {
  describe("Basic Rendering", () => {
    it("should render table structure", () => {
      render(
        <OrdersTable>
          <div>Table content</div>
        </OrdersTable>
      );

      const table = screen.getByRole("table");
      expect(table).toBeInTheDocument();
    });

    it("should render children content", () => {
      render(
        <OrdersTable>
          <div data-testid="table-content">Table content</div>
        </OrdersTable>
      );

      const content = screen.getByTestId("table-content");
      expect(content).toBeInTheDocument();
    });
  });

  describe("Loading State", () => {
    it("should show loading spinner when loading", () => {
      render(
        <OrdersTable loading>
          <div>Table content</div>
        </OrdersTable>
      );

      const spinner = screen.getByTestId("loading-spinner");
      expect(spinner).toBeInTheDocument();
    });

    it("should show loading message when loading", () => {
      render(
        <OrdersTable loading>
          <div>Table content</div>
        </OrdersTable>
      );

      const loadingText = screen.getByText("Cargando pedidos...");
      expect(loadingText).toBeInTheDocument();
    });
  });

  describe("Error State", () => {
    it("should show error message when error occurs", () => {
      const errorMessage = "Error al cargar los pedidos";
      render(
        <OrdersTable error={errorMessage}>
          <div>Table content</div>
        </OrdersTable>
      );

      const errorText = screen.getByText(errorMessage);
      expect(errorText).toBeInTheDocument();
    });

    it("should show retry button when error occurs", () => {
      const errorMessage = "Error al cargar los pedidos";
      const onRetry = jest.fn();
      render(
        <OrdersTable error={errorMessage} onRetry={onRetry}>
          <div>Table content</div>
        </OrdersTable>
      );

      const retryButton = screen.getByRole("button", { name: /reintentar/i });
      expect(retryButton).toBeInTheDocument();
    });
  });

  describe("Empty State", () => {
    it("should show empty message when no orders", () => {
      render(
        <OrdersTable empty>
          <div>Table content</div>
        </OrdersTable>
      );

      const emptyText = screen.getByText("No hay pedidos disponibles");
      expect(emptyText).toBeInTheDocument();
    });

    it("should show empty illustration when no orders", () => {
      render(
        <OrdersTable empty>
          <div>Table content</div>
        </OrdersTable>
      );

      const illustration = screen.getByTestId("empty-illustration");
      expect(illustration).toBeInTheDocument();
    });
  });

  describe("Table Configuration", () => {
    it("should accept className prop", () => {
      render(
        <OrdersTable className="custom-table">
          <div>Table content</div>
        </OrdersTable>
      );

      const table = screen.getByRole("table");
      expect(table).toHaveClass("custom-table");
    });

    it("should accept data-testid prop", () => {
      render(
        <OrdersTable data-testid="orders-table">
          <div>Table content</div>
        </OrdersTable>
      );

      const table = screen.getByTestId("orders-table");
      expect(table).toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("should have proper table role", () => {
      render(
        <OrdersTable>
          <div>Table content</div>
        </OrdersTable>
      );

      const table = screen.getByRole("table");
      expect(table).toBeInTheDocument();
    });

    it("should have proper ARIA attributes", () => {
      render(
        <OrdersTable aria-label="Tabla de pedidos">
          <div>Table content</div>
        </OrdersTable>
      );

      const table = screen.getByRole("table");
      expect(table).toHaveAttribute("aria-label", "Tabla de pedidos");
    });

    it("should announce loading state to screen readers", () => {
      render(
        <OrdersTable loading>
          <div>Table content</div>
        </OrdersTable>
      );

      const loadingRegion = screen.getByRole("status");
      expect(loadingRegion).toBeInTheDocument();
    });
  });

  describe("State Combinations", () => {
    it("should prioritize loading over other states", () => {
      render(
        <OrdersTable loading error="Error" empty>
          <div>Table content</div>
        </OrdersTable>
      );

      const spinner = screen.getByTestId("loading-spinner");
      expect(spinner).toBeInTheDocument();
    });

    it("should prioritize error over empty state", () => {
      render(
        <OrdersTable error="Error" empty>
          <div>Table content</div>
        </OrdersTable>
      );

      const errorText = screen.getByText("Error");
      expect(errorText).toBeInTheDocument();
    });
  });

  describe("Event Handlers", () => {
    it("should call onRetry when retry button is clicked", () => {
      const onRetry = jest.fn();
      render(
        <OrdersTable error="Error" onRetry={onRetry}>
          <div>Table content</div>
        </OrdersTable>
      );

      const retryButton = screen.getByRole("button", { name: /reintentar/i });
      retryButton.click();

      expect(onRetry).toHaveBeenCalledTimes(1);
    });
  });
});
