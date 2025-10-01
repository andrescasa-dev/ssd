/**
 * RED-010: Test para validar componente Button
 * Este test debe FALLAR inicialmente porque el componente no existe
 */

import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { Button } from "./Button";

describe("Button Component", () => {
  describe("Basic Rendering", () => {
    it("should render button with text", () => {
      render(<Button>Click me</Button>);

      const button = screen.getByRole("button", { name: /click me/i });
      expect(button).toBeInTheDocument();
    });

    it("should render button with children", () => {
      render(
        <Button>
          <span>Icon</span> Text
        </Button>
      );

      const button = screen.getByRole("button");
      expect(button).toHaveTextContent("Icon Text");
    });
  });

  describe("Variants", () => {
    it("should apply primary variant styles", () => {
      render(<Button variant="primary">Primary Button</Button>);

      const button = screen.getByRole("button");
      expect(button).toHaveClass("bg-blue-600", "text-white");
    });

    it("should apply secondary variant styles", () => {
      render(<Button variant="secondary">Secondary Button</Button>);

      const button = screen.getByRole("button");
      expect(button).toHaveClass("bg-gray-200", "text-gray-800");
    });

    it("should apply danger variant styles", () => {
      render(<Button variant="danger">Danger Button</Button>);

      const button = screen.getByRole("button");
      expect(button).toHaveClass("bg-red-600", "text-white");
    });
  });

  describe("Sizes", () => {
    it("should apply small size styles", () => {
      render(<Button size="sm">Small Button</Button>);

      const button = screen.getByRole("button");
      expect(button).toHaveClass("px-2", "py-1", "text-sm");
    });

    it("should apply medium size styles", () => {
      render(<Button size="md">Medium Button</Button>);

      const button = screen.getByRole("button");
      expect(button).toHaveClass("px-4", "py-2", "text-base");
    });

    it("should apply large size styles", () => {
      render(<Button size="lg">Large Button</Button>);

      const button = screen.getByRole("button");
      expect(button).toHaveClass("px-6", "py-3", "text-lg");
    });
  });

  describe("States", () => {
    it("should handle disabled state", () => {
      render(<Button disabled>Disabled Button</Button>);

      const button = screen.getByRole("button");
      expect(button).toBeDisabled();
      expect(button).toHaveClass(
        "disabled:opacity-50",
        "disabled:cursor-not-allowed"
      );
    });

    it("should handle loading state", () => {
      render(<Button loading>Loading Button</Button>);

      const button = screen.getByRole("button");
      expect(button).toBeDisabled();
      expect(button).toHaveTextContent("Loading...");
    });

    it("should show loading spinner when loading", () => {
      render(<Button loading>Loading Button</Button>);

      const spinner = screen.getByTestId("loading-spinner");
      expect(spinner).toBeInTheDocument();
    });
  });

  describe("Interactions", () => {
    it("should call onClick when clicked", () => {
      const handleClick = jest.fn();
      render(<Button onClick={handleClick}>Click me</Button>);

      const button = screen.getByRole("button");
      fireEvent.click(button);

      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("should not call onClick when disabled", () => {
      const handleClick = jest.fn();
      render(
        <Button onClick={handleClick} disabled>
          Disabled Button
        </Button>
      );

      const button = screen.getByRole("button");
      fireEvent.click(button);

      expect(handleClick).not.toHaveBeenCalled();
    });

    it("should not call onClick when loading", () => {
      const handleClick = jest.fn();
      render(
        <Button onClick={handleClick} loading>
          Loading Button
        </Button>
      );

      const button = screen.getByRole("button");
      fireEvent.click(button);

      expect(handleClick).not.toHaveBeenCalled();
    });
  });

  describe("HTML Attributes", () => {
    it("should accept type attribute", () => {
      render(<Button type="submit">Submit Button</Button>);

      const button = screen.getByRole("button");
      expect(button).toHaveAttribute("type", "submit");
    });

    it("should accept data attributes", () => {
      render(<Button data-testid="custom-button">Custom Button</Button>);

      const button = screen.getByTestId("custom-button");
      expect(button).toBeInTheDocument();
    });

    it("should accept className prop", () => {
      render(<Button className="custom-class">Custom Button</Button>);

      const button = screen.getByRole("button");
      expect(button).toHaveClass("custom-class");
    });
  });

  describe("Accessibility", () => {
    it("should have proper ARIA attributes", () => {
      render(<Button aria-label="Close dialog">×</Button>);

      const button = screen.getByRole("button");
      expect(button).toHaveAttribute("aria-label", "Close dialog");
    });

    it("should be focusable", () => {
      render(<Button>Focusable Button</Button>);

      const button = screen.getByRole("button");
      button.focus();

      expect(button).toHaveFocus();
    });

    it("should not be focusable when disabled", () => {
      render(<Button disabled>Disabled Button</Button>);

      const button = screen.getByRole("button");
      expect(button).toBeDisabled();
    });
  });

  describe("Combined Props", () => {
    it("should handle multiple props together", () => {
      const handleClick = jest.fn();
      render(
        <Button
          variant="primary"
          size="lg"
          onClick={handleClick}
          className="custom-class"
          data-testid="combined-button"
        >
          Combined Button
        </Button>
      );

      const button = screen.getByTestId("combined-button");
      expect(button).toHaveClass("bg-blue-600", "px-6", "py-3", "custom-class");
      expect(button).toHaveTextContent("Combined Button");

      fireEvent.click(button);
      expect(handleClick).toHaveBeenCalledTimes(1);
    });
  });
});
