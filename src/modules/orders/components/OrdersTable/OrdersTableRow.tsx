/**
 * Componente OrdersTableRow
 * Fila de tabla para mostrar un pedido con estilos basados en estado y prioridad
 */

import React from "react";
import { cn } from "../../../../core/utils/cn";
import { Order, OrderStatus, Priority } from "../../../../core/types";

export interface OrdersTableRowProps {
  order: Order;
  children: React.ReactNode;
  selected?: boolean;
  disabled?: boolean;
  onClick?: (order: Order) => void;
  onDoubleClick?: (order: Order) => void;
  className?: string;
  "data-testid"?: string;
}

const getPriorityStyles = (priority: Priority): string => {
  switch (priority) {
    case "urgent":
      return "border-l-4 border-red-500";
    case "high":
      return "border-l-4 border-orange-500";
    case "normal":
      return "border-l-4 border-blue-500";
    case "low":
      return "border-l-4 border-gray-300";
    default:
      return "border-l-4 border-gray-300";
  }
};

const getStatusStyles = (status: OrderStatus): string => {
  switch (status) {
    case "pending":
      return "bg-yellow-50";
    case "preparing":
      return "bg-blue-50";
    case "ready":
      return "bg-green-50";
    case "delivered":
      return "bg-gray-50";
    case "cancelled":
      return "bg-red-50";
    default:
      return "bg-white";
  }
};

export const OrdersTableRow = React.forwardRef<
  HTMLTableRowElement,
  OrdersTableRowProps
>(
  (
    {
      order,
      children,
      selected = false,
      disabled = false,
      onClick,
      onDoubleClick,
      className,
      "data-testid": dataTestId,
      ...props
    },
    ref
  ) => {
    const handleClick = () => {
      if (!disabled && onClick) {
        onClick(order);
      }
    };

    const handleDoubleClick = () => {
      if (!disabled && onDoubleClick) {
        onDoubleClick(order);
      }
    };

    const handleKeyDown = (event: React.KeyboardEvent) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        handleClick();
      }
    };

    return (
      <tr
        ref={ref}
        role="row"
        data-testid={dataTestId}
        aria-selected={selected}
        tabIndex={onClick ? 0 : undefined}
        onClick={handleClick}
        onDoubleClick={handleDoubleClick}
        onKeyDown={handleKeyDown}
        className={cn(
          // Base styles
          "border-b border-gray-200 transition-colors",
          // Hover state
          !disabled && "hover:bg-gray-50",
          // Selected state
          selected && "bg-blue-50",
          // Disabled state
          disabled && "opacity-50 cursor-not-allowed",
          // Priority-based styling
          getPriorityStyles(order.priority),
          // Status-based styling
          getStatusStyles(order.status),
          // Custom className
          className
        )}
        {...props}
      >
        {children}
      </tr>
    );
  }
);

OrdersTableRow.displayName = "OrdersTableRow";