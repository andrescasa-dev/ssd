/**
 * RED-022: Test para validar componente OrderStatusBadge
 * Este test debe FALLAR inicialmente porque el componente no existe
 */

import React from "react";
import { render, screen } from "@testing-library/react";
import { OrderStatusBadge } from "./OrderStatusBadge";

describe("OrderStatusBadge Component", () => {
  describe("Basic Rendering", () => {
    it("should render badge with status text", () => {
      render(<OrderStatusBadge status="pending" />);
      
      const badge = screen.getByText("Pendiente");
      expect(badge).toBeInTheDocument();
    });

    it("should render as span element", () => {
      render(<OrderStatusBadge status="pending" />);
      
      const badge = screen.getByText("Pendiente");
      expect(badge.tagName).toBe("SPAN");
    });
  });

  describe("Status Variants", () => {
    it("should render pending status correctly", () => {
      render(<OrderStatusBadge status="pending" />);
      
      const badge = screen.getByText("Pendiente");
      expect(badge).toHaveClass("bg-yellow-100", "text-yellow-800");
    });

    it("should render preparing status correctly", () => {
      render(<OrderStatusBadge status="preparing" />);
      
      const badge = screen.getByText("Preparando");
      expect(badge).toHaveClass("bg-blue-100", "text-blue-800");
    });

    it("should render ready status correctly", () => {
      render(<OrderStatusBadge status="ready" />);
      
      const badge = screen.getByText("Listo");
      expect(badge).toHaveClass("bg-green-100", "text-green-800");
    });

    it("should render delivered status correctly", () => {
      render(<OrderStatusBadge status="delivered" />);
      
      const badge = screen.getByText("Entregado");
      expect(badge).toHaveClass("bg-gray-100", "text-gray-800");
    });

    it("should render cancelled status correctly", () => {
      render(<OrderStatusBadge status="cancelled" />);
      
      const badge = screen.getByText("Cancelado");
      expect(badge).toHaveClass("bg-red-100", "text-red-800");
    });
  });

  describe("Size Variants", () => {
    it("should render small size", () => {
      render(<OrderStatusBadge status="pending" size="sm" />);
      
      const badge = screen.getByText("Pendiente");
      expect(badge).toHaveClass("px-2", "py-1", "text-xs");
    });

    it("should render medium size", () => {
      render(<OrderStatusBadge status="pending" size="md" />);
      
      const badge = screen.getByText("Pendiente");
      expect(badge).toHaveClass("px-2.5", "py-0.5", "text-sm");
    });

    it("should render large size", () => {
      render(<OrderStatusBadge status="pending" size="lg" />);
      
      const badge = screen.getByText("Pendiente");
      expect(badge).toHaveClass("px-3", "py-1", "text-base");
    });
  });

  describe("Visual States", () => {
    it("should show dot indicator", () => {
      render(<OrderStatusBadge status="pending" showDot />);
      
      const dot = screen.getByTestId("status-dot");
      expect(dot).toBeInTheDocument();
    });

    it("should not show dot indicator by default", () => {
      render(<OrderStatusBadge status="pending" />);
      
      const dot = screen.queryByTestId("status-dot");
      expect(dot).not.toBeInTheDocument();
    });

    it("should apply dot color based on status", () => {
      render(<OrderStatusBadge status="ready" showDot />);
      
      const dot = screen.getByTestId("status-dot");
      expect(dot).toHaveClass("bg-green-500");
    });
  });

  describe("Customization", () => {
    it("should accept custom className", () => {
      render(<OrderStatusBadge status="pending" className="custom-badge" />);
      
      const badge = screen.getByText("Pendiente");
      expect(badge).toHaveClass("custom-badge");
    });

    it("should accept data-testid prop", () => {
      render(<OrderStatusBadge status="pending" data-testid="status-badge" />);
      
      const badge = screen.getByTestId("status-badge");
      expect(badge).toBeInTheDocument();
    });

    it("should accept custom text", () => {
      render(<OrderStatusBadge status="pending" text="Custom Status" />);
      
      const badge = screen.getByText("Custom Status");
      expect(badge).toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("should have proper ARIA attributes", () => {
      render(<OrderStatusBadge status="pending" />);
      
      const badge = screen.getByText("Pendiente");
      expect(badge).toHaveAttribute("role", "status");
      expect(badge).toHaveAttribute("aria-label", "Estado: Pendiente");
    });

    it("should be focusable when interactive", () => {
      const onClick = jest.fn();
      render(<OrderStatusBadge status="pending" onClick={onClick} />);
      
      const badge = screen.getByText("Pendiente");
      expect(badge).toHaveAttribute("tabIndex", "0");
    });

    it("should not be focusable when not interactive", () => {
      render(<OrderStatusBadge status="pending" />);
      
      const badge = screen.getByText("Pendiente");
      expect(badge).not.toHaveAttribute("tabIndex");
    });
  });

  describe("Interactions", () => {
    it("should call onClick when clicked", () => {
      const onClick = jest.fn();
      render(<OrderStatusBadge status="pending" onClick={onClick} />);
      
      const badge = screen.getByText("Pendiente");
      badge.click();
      
      expect(onClick).toHaveBeenCalledWith("pending");
    });

    it("should handle keyboard interactions", () => {
      const onClick = jest.fn();
      render(<OrderStatusBadge status="pending" onClick={onClick} />);
      
      const badge = screen.getByText("Pendiente");
      badge.focus();
      expect(badge).toHaveFocus();
      
      // Simulate Enter key using fireEvent
      const { fireEvent } = require("@testing-library/react");
      fireEvent.keyDown(badge, { key: "Enter" });
      expect(onClick).toHaveBeenCalledWith("pending");
    });
  });

  describe("Status Icons", () => {
    it("should show pending icon", () => {
      render(<OrderStatusBadge status="pending" showIcon />);
      
      const icon = screen.getByTestId("status-icon");
      expect(icon).toBeInTheDocument();
    });

    it("should show preparing icon", () => {
      render(<OrderStatusBadge status="preparing" showIcon />);
      
      const icon = screen.getByTestId("status-icon");
      expect(icon).toBeInTheDocument();
    });

    it("should show ready icon", () => {
      render(<OrderStatusBadge status="ready" showIcon />);
      
      const icon = screen.getByTestId("status-icon");
      expect(icon).toBeInTheDocument();
    });

    it("should show delivered icon", () => {
      render(<OrderStatusBadge status="delivered" showIcon />);
      
      const icon = screen.getByTestId("status-icon");
      expect(icon).toBeInTheDocument();
    });

    it("should show cancelled icon", () => {
      render(<OrderStatusBadge status="cancelled" showIcon />);
      
      const icon = screen.getByTestId("status-icon");
      expect(icon).toBeInTheDocument();
    });
  });

  describe("Combined Props", () => {
    it("should handle multiple props together", () => {
      const onClick = jest.fn();
      render(
        <OrderStatusBadge
          status="ready"
          size="lg"
          showDot
          showIcon
          onClick={onClick}
          className="custom-badge"
          data-testid="combined-badge"
        />
      );
      
      const badge = screen.getByTestId("combined-badge");
      expect(badge).toHaveClass("bg-green-100", "text-green-800", "px-3", "py-1", "text-base", "custom-badge");
      expect(badge).toHaveAttribute("role", "status");
      expect(badge).toHaveAttribute("tabIndex", "0");
      
      const dot = screen.getByTestId("status-dot");
      expect(dot).toHaveClass("bg-green-500");
      
      const icon = screen.getByTestId("status-icon");
      expect(icon).toBeInTheDocument();
    });
  });
});
