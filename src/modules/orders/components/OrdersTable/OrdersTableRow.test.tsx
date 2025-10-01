/**
 * RED-020: Test para validar componente OrdersTableRow
 * Este test debe FALLAR inicialmente porque el componente no existe
 */

import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { OrdersTableRow } from "./OrdersTableRow";
import { Order } from "../../../../core/types";

// Mock data para testing
const mockOrder: Order = {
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

describe("OrdersTableRow Component", () => {
  describe("Basic Rendering", () => {
    it("should render table row", () => {
      render(
        <OrdersTableRow order={mockOrder}>
          <td>Mesa 5</td>
          <td>ORD-001</td>
        </OrdersTableRow>
      );

      const row = screen.getByRole("row");
      expect(row).toBeInTheDocument();
    });

    it("should render children content", () => {
      render(
        <OrdersTableRow order={mockOrder}>
          <td data-testid="table-cell">Mesa 5</td>
        </OrdersTableRow>
      );

      const cell = screen.getByTestId("table-cell");
      expect(cell).toBeInTheDocument();
    });
  });

  describe("Order Data Display", () => {
    it("should display order table number", () => {
      render(
        <OrdersTableRow order={mockOrder}>
          <td>Mesa {mockOrder.table}</td>
        </OrdersTableRow>
      );

      expect(screen.getByText("Mesa 5")).toBeInTheDocument();
    });

    it("should display order ID", () => {
      render(
        <OrdersTableRow order={mockOrder}>
          <td>{mockOrder.id}</td>
        </OrdersTableRow>
      );

      expect(screen.getByText("ORD-001")).toBeInTheDocument();
    });

    it("should display order status", () => {
      render(
        <OrdersTableRow order={mockOrder}>
          <td>{mockOrder.status}</td>
        </OrdersTableRow>
      );

      expect(screen.getByText("pending")).toBeInTheDocument();
    });

    it("should display order priority", () => {
      render(
        <OrdersTableRow order={mockOrder}>
          <td>{mockOrder.priority}</td>
        </OrdersTableRow>
      );

      expect(screen.getByText("normal")).toBeInTheDocument();
    });
  });

  describe("Row States", () => {
    it("should apply selected state styles", () => {
      render(
        <OrdersTableRow order={mockOrder} selected>
          <td>Mesa 5</td>
        </OrdersTableRow>
      );

      const row = screen.getByRole("row");
      expect(row).toHaveClass("bg-blue-50");
    });

    it("should apply hover state styles", () => {
      render(
        <OrdersTableRow order={mockOrder}>
          <td>Mesa 5</td>
        </OrdersTableRow>
      );

      const row = screen.getByRole("row");
      expect(row).toHaveClass("hover:bg-gray-50");
    });

    it("should apply disabled state styles", () => {
      render(
        <OrdersTableRow order={mockOrder} disabled>
          <td>Mesa 5</td>
        </OrdersTableRow>
      );

      const row = screen.getByRole("row");
      expect(row).toHaveClass("opacity-50", "cursor-not-allowed");
    });
  });

  describe("Priority-based Styling", () => {
    it("should apply urgent priority styles", () => {
      const urgentOrder = { ...mockOrder, priority: "urgent" as const };
      render(
        <OrdersTableRow order={urgentOrder}>
          <td>Mesa 5</td>
        </OrdersTableRow>
      );

      const row = screen.getByRole("row");
      expect(row).toHaveClass("border-l-4", "border-red-500");
    });

    it("should apply high priority styles", () => {
      const highOrder = { ...mockOrder, priority: "high" as const };
      render(
        <OrdersTableRow order={highOrder}>
          <td>Mesa 5</td>
        </OrdersTableRow>
      );

      const row = screen.getByRole("row");
      expect(row).toHaveClass("border-l-4", "border-orange-500");
    });

    it("should apply normal priority styles", () => {
      const normalOrder = { ...mockOrder, priority: "normal" as const };
      render(
        <OrdersTableRow order={normalOrder}>
          <td>Mesa 5</td>
        </OrdersTableRow>
      );

      const row = screen.getByRole("row");
      expect(row).toHaveClass("border-l-4", "border-blue-500");
    });

    it("should apply low priority styles", () => {
      const lowOrder = { ...mockOrder, priority: "low" as const };
      render(
        <OrdersTableRow order={lowOrder}>
          <td>Mesa 5</td>
        </OrdersTableRow>
      );

      const row = screen.getByRole("row");
      expect(row).toHaveClass("border-l-4", "border-gray-300");
    });
  });

  describe("Status-based Styling", () => {
    it("should apply pending status styles", () => {
      const pendingOrder = { ...mockOrder, status: "pending" as const };
      render(
        <OrdersTableRow order={pendingOrder}>
          <td>Mesa 5</td>
        </OrdersTableRow>
      );

      const row = screen.getByRole("row");
      expect(row).toHaveClass("bg-yellow-50");
    });

    it("should apply preparing status styles", () => {
      const preparingOrder = { ...mockOrder, status: "preparing" as const };
      render(
        <OrdersTableRow order={preparingOrder}>
          <td>Mesa 5</td>
        </OrdersTableRow>
      );

      const row = screen.getByRole("row");
      expect(row).toHaveClass("bg-blue-50");
    });

    it("should apply ready status styles", () => {
      const readyOrder = { ...mockOrder, status: "ready" as const };
      render(
        <OrdersTableRow order={readyOrder}>
          <td>Mesa 5</td>
        </OrdersTableRow>
      );

      const row = screen.getByRole("row");
      expect(row).toHaveClass("bg-green-50");
    });

    it("should apply delivered status styles", () => {
      const deliveredOrder = { ...mockOrder, status: "delivered" as const };
      render(
        <OrdersTableRow order={deliveredOrder}>
          <td>Mesa 5</td>
        </OrdersTableRow>
      );

      const row = screen.getByRole("row");
      expect(row).toHaveClass("bg-gray-50");
    });

    it("should apply cancelled status styles", () => {
      const cancelledOrder = { ...mockOrder, status: "cancelled" as const };
      render(
        <OrdersTableRow order={cancelledOrder}>
          <td>Mesa 5</td>
        </OrdersTableRow>
      );

      const row = screen.getByRole("row");
      expect(row).toHaveClass("bg-red-50");
    });
  });

  describe("Interactions", () => {
    it("should call onClick when row is clicked", () => {
      const onClick = jest.fn();
      render(
        <OrdersTableRow order={mockOrder} onClick={onClick}>
          <td>Mesa 5</td>
        </OrdersTableRow>
      );

      const row = screen.getByRole("row");
      fireEvent.click(row);

      expect(onClick).toHaveBeenCalledWith(mockOrder);
    });

    it("should not call onClick when disabled", () => {
      const onClick = jest.fn();
      render(
        <OrdersTableRow order={mockOrder} onClick={onClick} disabled>
          <td>Mesa 5</td>
        </OrdersTableRow>
      );

      const row = screen.getByRole("row");
      fireEvent.click(row);

      expect(onClick).not.toHaveBeenCalled();
    });

    it("should call onDoubleClick when row is double-clicked", () => {
      const onDoubleClick = jest.fn();
      render(
        <OrdersTableRow order={mockOrder} onDoubleClick={onDoubleClick}>
          <td>Mesa 5</td>
        </OrdersTableRow>
      );

      const row = screen.getByRole("row");
      fireEvent.doubleClick(row);

      expect(onDoubleClick).toHaveBeenCalledWith(mockOrder);
    });
  });

  describe("Accessibility", () => {
    it("should have proper table row role", () => {
      render(
        <OrdersTableRow order={mockOrder}>
          <td>Mesa 5</td>
        </OrdersTableRow>
      );

      const row = screen.getByRole("row");
      expect(row).toBeInTheDocument();
    });

    it("should be focusable when clickable", () => {
      const onClick = jest.fn();
      render(
        <OrdersTableRow order={mockOrder} onClick={onClick}>
          <td>Mesa 5</td>
        </OrdersTableRow>
      );

      const row = screen.getByRole("row");
      row.focus();
      expect(row).toHaveFocus();
    });

    it("should have proper ARIA attributes", () => {
      render(
        <OrdersTableRow order={mockOrder} selected>
          <td>Mesa 5</td>
        </OrdersTableRow>
      );

      const row = screen.getByRole("row");
      expect(row).toHaveAttribute("aria-selected", "true");
    });
  });

  describe("Props Handling", () => {
    it("should accept className prop", () => {
      render(
        <OrdersTableRow order={mockOrder} className="custom-row">
          <td>Mesa 5</td>
        </OrdersTableRow>
      );

      const row = screen.getByRole("row");
      expect(row).toHaveClass("custom-row");
    });

    it("should accept data-testid prop", () => {
      render(
        <OrdersTableRow order={mockOrder} data-testid="order-row">
          <td>Mesa 5</td>
        </OrdersTableRow>
      );

      const row = screen.getByTestId("order-row");
      expect(row).toBeInTheDocument();
    });
  });

  describe("Combined States", () => {
    it("should handle multiple states together", () => {
      const urgentOrder = { ...mockOrder, priority: "urgent" as const, status: "preparing" as const };
      const onClick = jest.fn();
      
      render(
        <OrdersTableRow 
          order={urgentOrder} 
          onClick={onClick}
          selected
          className="custom-row"
        >
          <td>Mesa 5</td>
        </OrdersTableRow>
      );

      const row = screen.getByRole("row");
      expect(row).toHaveClass("bg-blue-50", "border-l-4", "border-red-500", "custom-row");
      expect(row).toHaveAttribute("aria-selected", "true");
    });
  });
});

