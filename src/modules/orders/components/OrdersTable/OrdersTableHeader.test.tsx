/**
 * RED-019: Test para validar componente OrdersTableHeader
 * Este test debe FALLAR inicialmente porque el componente no existe
 */

import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { OrdersTableHeader } from "./OrdersTableHeader";

describe("OrdersTableHeader Component", () => {
  describe("Basic Rendering", () => {
    it("should render table header", () => {
      render(
        <OrdersTableHeader>
          <tr>
            <th>Mesa</th>
            <th>Pedido</th>
          </tr>
        </OrdersTableHeader>
      );

      const thead = screen.getByRole("rowgroup");
      expect(thead).toBeInTheDocument();
    });

    it("should render children content", () => {
      render(
        <OrdersTableHeader>
          <tr>
            <th data-testid="table-header">Mesa</th>
          </tr>
        </OrdersTableHeader>
      );

      const header = screen.getByTestId("table-header");
      expect(header).toBeInTheDocument();
    });
  });

  describe("Sorting Functionality", () => {
    it("should show sort indicators when sortable", () => {
      render(
        <OrdersTableHeader sortable>
          <tr>
            <th>Mesa</th>
            <th>Pedido</th>
          </tr>
        </OrdersTableHeader>
      );

      const thead = screen.getByRole("rowgroup");
      expect(thead).toBeInTheDocument();
    });

    it("should call onSort when header is clicked", () => {
      const onSort = jest.fn();
      render(
        <OrdersTableHeader onSort={onSort}>
          <tr>
            <th data-sortable="table">Mesa</th>
          </tr>
        </OrdersTableHeader>
      );

      const sortableHeader = screen.getByText("Mesa");
      fireEvent.click(sortableHeader);

      expect(onSort).toHaveBeenCalledWith("table");
    });

    it("should show current sort direction", () => {
      render(
        <OrdersTableHeader sortBy="table" sortOrder="asc">
          <tr>
            <th data-sortable="table">Mesa</th>
          </tr>
        </OrdersTableHeader>
      );

      const sortableHeader = screen.getByRole("columnheader", { name: /mesa/i });
      expect(sortableHeader).toHaveAttribute("data-sort-direction", "asc");
    });
  });

  describe("Column Configuration", () => {
    it("should render all required columns", () => {
      render(
        <OrdersTableHeader>
          <tr>
            <th>Mesa</th>
            <th>Pedido</th>
            <th>Estado</th>
            <th>Prioridad</th>
            <th>Tiempo</th>
            <th>Acciones</th>
          </tr>
        </OrdersTableHeader>
      );

      expect(screen.getByText("Mesa")).toBeInTheDocument();
      expect(screen.getByText("Pedido")).toBeInTheDocument();
      expect(screen.getByText("Estado")).toBeInTheDocument();
      expect(screen.getByText("Prioridad")).toBeInTheDocument();
      expect(screen.getByText("Tiempo")).toBeInTheDocument();
      expect(screen.getByText("Acciones")).toBeInTheDocument();
    });

    it("should apply column classes correctly", () => {
      render(
        <OrdersTableHeader>
          <tr>
            <th className="w-16">Mesa</th>
            <th className="w-32">Pedido</th>
            <th className="w-24">Estado</th>
          </tr>
        </OrdersTableHeader>
      );

      const mesaHeader = screen.getByText("Mesa");
      const pedidoHeader = screen.getByText("Pedido");
      const estadoHeader = screen.getByText("Estado");

      expect(mesaHeader).toHaveClass("w-16");
      expect(pedidoHeader).toHaveClass("w-32");
      expect(estadoHeader).toHaveClass("w-24");
    });
  });

  describe("Accessibility", () => {
    it("should have proper table header role", () => {
      render(
        <OrdersTableHeader>
          <tr>
            <th>Mesa</th>
          </tr>
        </OrdersTableHeader>
      );

      const thead = screen.getByRole("rowgroup");
      expect(thead).toBeInTheDocument();
    });

    it("should have proper ARIA attributes for sorting", () => {
      render(
        <OrdersTableHeader sortBy="table" sortOrder="asc">
          <tr>
            <th data-sortable="table">
              Mesa
            </th>
          </tr>
        </OrdersTableHeader>
      );

      const sortableHeader = screen.getByRole("columnheader", { name: /mesa/i });
      expect(sortableHeader).toHaveAttribute("aria-sort", "ascending");
    });

    it("should be keyboard accessible", () => {
      const onSort = jest.fn();
      render(
        <OrdersTableHeader onSort={onSort}>
          <tr>
            <th data-sortable="table">
              Mesa
            </th>
          </tr>
        </OrdersTableHeader>
      );

      const sortableHeader = screen.getByRole("columnheader", { name: /mesa/i });
      sortableHeader.focus();
      expect(sortableHeader).toHaveFocus();

      fireEvent.keyDown(sortableHeader, { key: "Enter" });
      expect(onSort).toHaveBeenCalledWith("table");
    });
  });

  describe("Visual States", () => {
    it("should show hover state on sortable columns", () => {
      render(
        <OrdersTableHeader>
          <tr>
            <th data-sortable="table">
              Mesa
            </th>
          </tr>
        </OrdersTableHeader>
      );

      const sortableHeader = screen.getByRole("columnheader", { name: /mesa/i });
      expect(sortableHeader).toHaveClass("hover:bg-gray-50");
    });

    it("should show active sort state", () => {
      render(
        <OrdersTableHeader sortBy="table" sortOrder="desc">
          <tr>
            <th data-sortable="table">
              Mesa
            </th>
          </tr>
        </OrdersTableHeader>
      );

      const sortableHeader = screen.getByRole("columnheader", { name: /mesa/i });
      expect(sortableHeader).toHaveClass("bg-blue-50");
    });
  });

  describe("Props Handling", () => {
    it("should accept className prop", () => {
      render(
        <OrdersTableHeader className="custom-header">
          <tr>
            <th>Mesa</th>
          </tr>
        </OrdersTableHeader>
      );

      const thead = screen.getByRole("rowgroup");
      expect(thead).toHaveClass("custom-header");
    });

    it("should accept data-testid prop", () => {
      render(
        <OrdersTableHeader data-testid="orders-header">
          <tr>
            <th>Mesa</th>
          </tr>
        </OrdersTableHeader>
      );

      const thead = screen.getByTestId("orders-header");
      expect(thead).toBeInTheDocument();
    });
  });

  describe("Event Handling", () => {
    it("should handle multiple sort clicks", () => {
      const onSort = jest.fn();
      render(
        <OrdersTableHeader onSort={onSort}>
          <tr>
            <th data-sortable="table">Mesa</th>
            <th data-sortable="status">Estado</th>
          </tr>
        </OrdersTableHeader>
      );

      const mesaHeader = screen.getByText("Mesa");
      const estadoHeader = screen.getByText("Estado");

      fireEvent.click(mesaHeader);
      fireEvent.click(estadoHeader);

      expect(onSort).toHaveBeenCalledTimes(2);
      expect(onSort).toHaveBeenNthCalledWith(1, "table");
      expect(onSort).toHaveBeenNthCalledWith(2, "status");
    });

    it("should not call onSort for non-sortable columns", () => {
      const onSort = jest.fn();
      render(
        <OrdersTableHeader onSort={onSort}>
          <tr>
            <th>Mesa</th>
            <th data-sortable="status">Estado</th>
          </tr>
        </OrdersTableHeader>
      );

      const mesaHeader = screen.getByText("Mesa");
      fireEvent.click(mesaHeader);

      expect(onSort).not.toHaveBeenCalled();
    });
  });
});
