/**
 * Componente OrderStatusBadge
 * Badge para mostrar el estado de un pedido con colores y estilos apropiados
 */

import React from "react";
import { cn } from "../../../../core/utils/cn";
import { OrderStatus } from "../../../../core/types";

export type BadgeSize = "sm" | "md" | "lg";

export interface OrderStatusBadgeProps {
  status: OrderStatus;
  size?: BadgeSize;
  showDot?: boolean;
  showIcon?: boolean;
  text?: string;
  onClick?: (status: OrderStatus) => void;
  className?: string;
  "data-testid"?: string;
}

const statusConfig = {
  pending: {
    text: "Pendiente",
    classes: "bg-yellow-100 text-yellow-800",
    dotColor: "bg-yellow-500",
    icon: (
      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
      </svg>
    ),
  },
  preparing: {
    text: "Preparando",
    classes: "bg-blue-100 text-blue-800",
    dotColor: "bg-blue-500",
    icon: (
      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.293l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13a1 1 0 102 0V9.414l1.293 1.293a1 1 0 001.414-1.414z" clipRule="evenodd" />
      </svg>
    ),
  },
  ready: {
    text: "Listo",
    classes: "bg-green-100 text-green-800",
    dotColor: "bg-green-500",
    icon: (
      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
      </svg>
    ),
  },
  delivered: {
    text: "Entregado",
    classes: "bg-gray-100 text-gray-800",
    dotColor: "bg-gray-500",
    icon: (
      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
      </svg>
    ),
  },
  cancelled: {
    text: "Cancelado",
    classes: "bg-red-100 text-red-800",
    dotColor: "bg-red-500",
    icon: (
      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
      </svg>
    ),
  },
};

const sizeConfig = {
  sm: "px-2 py-1 text-xs",
  md: "px-2.5 py-0.5 text-sm",
  lg: "px-3 py-1 text-base",
};

export const OrderStatusBadge = React.forwardRef<
  HTMLSpanElement,
  OrderStatusBadgeProps
>(
  (
    {
      status,
      size = "md",
      showDot = false,
      showIcon = false,
      text,
      onClick,
      className,
      "data-testid": dataTestId,
      ...props
    },
    ref
  ) => {
    const config = statusConfig[status];
    const displayText = text || config.text;

    const handleClick = () => {
      if (onClick) {
        onClick(status);
      }
    };

    const handleKeyDown = (event: React.KeyboardEvent) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        handleClick();
      }
    };

    return (
      <span
        ref={ref}
        role="status"
        aria-label={`Estado: ${displayText}`}
        tabIndex={onClick ? 0 : undefined}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        data-testid={dataTestId}
        className={cn(
          // Base styles
          "inline-flex items-center font-medium rounded-full",
          // Status-specific styles
          config.classes,
          // Size styles
          sizeConfig[size],
          // Interactive styles
          onClick && "cursor-pointer hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500",
          // Custom className
          className
        )}
        {...props}
      >
        {showDot && (
          <span
            data-testid="status-dot"
            className={cn("w-2 h-2 rounded-full mr-1.5", config.dotColor)}
          />
        )}
        {showIcon && (
          <span data-testid="status-icon" className="mr-1.5">
            {config.icon}
          </span>
        )}
        {displayText}
      </span>
    );
  }
);

OrderStatusBadge.displayName = "OrderStatusBadge";