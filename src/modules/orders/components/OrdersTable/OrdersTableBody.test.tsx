/**
 * RED-021: Test para validar componente OrdersTableBody
 * Este test debe FALLAR inicialmente porque el componente no existe
 */

import React from "react";
import { render, screen } from "@testing-library/react";
import { OrdersTableBody } from "./OrdersTableBody";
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

describe("OrdersTableBody Component", () => {
  describe("Basic Rendering", () => {
    it("should render table body", () => {
      render(
        <OrdersTableBody>
          <tr>
            <td>Mesa 5</td>
            <td>ORD-001</td>
          </tr>
        </OrdersTableBody>
      );

      const tbody = screen.getByRole("rowgroup");
      expect(tbody).toBeInTheDocument();
    });

    it("should render children content", () => {
      render(
        <OrdersTableBody>
          <tr data-testid="table-row">
            <td>Mesa 5</td>
          </tr>
        </OrdersTableBody>
      );

      const row = screen.getByTestId("table-row");
      expect(row).toBeInTheDocument();
    });
  });

  describe("Empty State", () => {
    it("should show empty message when no orders", () => {
      render(
        <OrdersTableBody empty>
          <tr>
            <td>Mesa 5</td>
          </tr>
        </OrdersTableBody>
      );

      const emptyMessage = screen.getByText("No hay pedidos disponibles");
      expect(emptyMessage).toBeInTheDocument();
    });

    it("should show custom empty message", () => {
      const customMessage = "No se encontraron pedidos";
      render(
        <OrdersTableBody empty emptyMessage={customMessage}>
          <tr>
            <td>Mesa 5</td>
          </tr>
        </OrdersTableBody>
      );

      const emptyMessage = screen.getByText(customMessage);
      expect(emptyMessage).toBeInTheDocument();
    });

    it("should show empty illustration when no orders", () => {
      render(
        <OrdersTableBody empty>
          <tr>
            <td>Mesa 5</td>
          </tr>
        </OrdersTableBody>
      );

      const illustration = screen.getByTestId("empty-illustration");
      expect(illustration).toBeInTheDocument();
    });

    it("should not show children when empty", () => {
      render(
        <OrdersTableBody empty>
          <tr data-testid="hidden-row">
            <td>Mesa 5</td>
          </tr>
        </OrdersTableBody>
      );

      const hiddenRow = screen.queryByTestId("hidden-row");
      expect(hiddenRow).not.toBeInTheDocument();
    });
  });

  describe("Loading State", () => {
    it("should show loading spinner when loading", () => {
      render(
        <OrdersTableBody loading>
          <tr>
            <td>Mesa 5</td>
          </tr>
        </OrdersTableBody>
      );

      const spinner = screen.getByTestId("loading-spinner");
      expect(spinner).toBeInTheDocument();
    });

    it("should show loading message when loading", () => {
      render(
        <OrdersTableBody loading>
          <tr>
            <td>Mesa 5</td>
          </tr>
        </OrdersTableBody>
      );

      const loadingText = screen.getByText("Cargando pedidos...");
      expect(loadingText).toBeInTheDocument();
    });

    it("should not show children when loading", () => {
      render(
        <OrdersTableBody loading>
          <tr data-testid="hidden-row">
            <td>Mesa 5</td>
          </tr>
        </OrdersTableBody>
      );

      const hiddenRow = screen.queryByTestId("hidden-row");
      expect(hiddenRow).not.toBeInTheDocument();
    });
  });

  describe("Error State", () => {
    it("should show error message when error occurs", () => {
      const errorMessage = "Error al cargar los pedidos";
      render(
        <OrdersTableBody error={errorMessage}>
          <tr>
            <td>Mesa 5</td>
          </tr>
        </OrdersTableBody>
      );

      const errorText = screen.getByText(errorMessage);
      expect(errorText).toBeInTheDocument();
    });

    it("should show retry button when error occurs", () => {
      const errorMessage = "Error al cargar los pedidos";
      const onRetry = jest.fn();
      render(
        <OrdersTableBody error={errorMessage} onRetry={onRetry}>
          <tr>
            <td>Mesa 5</td>
          </tr>
        </OrdersTableBody>
      );

      const retryButton = screen.getByRole("button", { name: /reintentar/i });
      expect(retryButton).toBeInTheDocument();
    });

    it("should not show children when error", () => {
      render(
        <OrdersTableBody error="Error">
          <tr data-testid="hidden-row">
            <td>Mesa 5</td>
          </tr>
        </OrdersTableBody>
      );

      const hiddenRow = screen.queryByTestId("hidden-row");
      expect(hiddenRow).not.toBeInTheDocument();
    });
  });

  describe("State Priority", () => {
    it("should prioritize loading over other states", () => {
      render(
        <OrdersTableBody loading error="Error" empty>
          <tr>
            <td>Mesa 5</td>
          </tr>
        </OrdersTableBody>
      );

      const spinner = screen.getByTestId("loading-spinner");
      expect(spinner).toBeInTheDocument();
    });

    it("should prioritize error over empty state", () => {
      render(
        <OrdersTableBody error="Error" empty>
          <tr>
            <td>Mesa 5</td>
          </tr>
        </OrdersTableBody>
      );

      const errorText = screen.getByText("Error");
      expect(errorText).toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("should have proper table body role", () => {
      render(
        <OrdersTableBody>
          <tr>
            <td>Mesa 5</td>
          </tr>
        </OrdersTableBody>
      );

      const tbody = screen.getByRole("rowgroup");
      expect(tbody).toBeInTheDocument();
    });

    it("should announce loading state to screen readers", () => {
      render(
        <OrdersTableBody loading>
          <tr>
            <td>Mesa 5</td>
          </tr>
        </OrdersTableBody>
      );

      const loadingRegion = screen.getByRole("status");
      expect(loadingRegion).toBeInTheDocument();
    });

    it("should announce empty state to screen readers", () => {
      render(
        <OrdersTableBody empty>
          <tr>
            <td>Mesa 5</td>
          </tr>
        </OrdersTableBody>
      );

      const emptyRegion = screen.getByRole("status");
      expect(emptyRegion).toBeInTheDocument();
    });
  });

  describe("Props Handling", () => {
    it("should accept className prop", () => {
      render(
        <OrdersTableBody className="custom-body">
          <tr>
            <td>Mesa 5</td>
          </tr>
        </OrdersTableBody>
      );

      const tbody = screen.getByRole("rowgroup");
      expect(tbody).toHaveClass("custom-body");
    });

    it("should accept data-testid prop", () => {
      render(
        <OrdersTableBody data-testid="orders-body">
          <tr>
            <td>Mesa 5</td>
          </tr>
        </OrdersTableBody>
      );

      const tbody = screen.getByTestId("orders-body");
      expect(tbody).toBeInTheDocument();
    });
  });

  describe("Event Handling", () => {
    it("should call onRetry when retry button is clicked", () => {
      const onRetry = jest.fn();
      render(
        <OrdersTableBody error="Error" onRetry={onRetry}>
          <tr>
            <td>Mesa 5</td>
          </tr>
        </OrdersTableBody>
      );

      const retryButton = screen.getByRole("button", { name: /reintentar/i });
      retryButton.click();

      expect(onRetry).toHaveBeenCalledTimes(1);
    });
  });
});

