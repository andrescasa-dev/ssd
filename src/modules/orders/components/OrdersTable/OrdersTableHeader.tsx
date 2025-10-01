/**
 * Componente OrdersTableHeader
 * Header de tabla con funcionalidad de ordenamiento
 */

import React from "react";
import { cn } from "../../../../core/utils/cn";

export type SortOrder = "asc" | "desc";
export type SortableField = "table" | "status" | "priority" | "orderTime";

export interface OrdersTableHeaderProps {
  children: React.ReactNode;
  sortable?: boolean;
  sortBy?: SortableField;
  sortOrder?: SortOrder;
  onSort?: (field: SortableField) => void;
  className?: string;
  "data-testid"?: string;
}

const SortIcon = ({ direction }: { direction?: SortOrder }) => {
  if (!direction) {
    return (
      <svg
        className="w-4 h-4 text-gray-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
        />
      </svg>
    );
  }

  if (direction === "asc") {
    return (
      <svg
        className="w-4 h-4 text-blue-600"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M5 15l7-7 7 7"
        />
      </svg>
    );
  }

  return (
    <svg
      className="w-4 h-4 text-blue-600"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M19 9l-7 7-7-7"
      />
    </svg>
  );
};

const SortableHeader = ({
  children,
  field,
  currentSortBy,
  currentSortOrder,
  onSort,
}: {
  children: React.ReactNode;
  field: SortableField;
  currentSortBy?: SortableField;
  currentSortOrder?: SortOrder;
  onSort?: (field: SortableField) => void;
}) => {
  const isActive = currentSortBy === field;
  const handleClick = () => {
    if (onSort) {
      onSort(field);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleClick();
    }
  };

  return (
    <th
      data-sortable={field}
      data-sort-direction={isActive ? currentSortOrder : undefined}
      aria-sort={
        isActive
          ? currentSortOrder === "asc"
            ? "ascending"
            : "descending"
          : "none"
      }
      tabIndex={0}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className={cn(
        "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider",
        "hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500",
        "cursor-pointer select-none",
        isActive && "bg-blue-50 text-blue-900"
      )}
    >
      <div className="flex items-center space-x-1">
        <span>{children}</span>
        <SortIcon direction={isActive ? currentSortOrder : undefined} />
      </div>
    </th>
  );
};

export const OrdersTableHeader = React.forwardRef<
  HTMLTableSectionElement,
  OrdersTableHeaderProps
>(
  (
    {
      children,
      sortable = false,
      sortBy,
      sortOrder,
      onSort,
      className,
      "data-testid": dataTestId,
      ...props
    },
    ref
  ) => {
    // Clonar children y agregar funcionalidad de sorting si es necesario
    const enhancedChildren = React.Children.map(children, (child) => {
      if (React.isValidElement(child) && child.type === "tr") {
        return React.cloneElement(
          child as React.ReactElement<any>,
          {},
          React.Children.map(child.props.children, (cell) => {
            if (
              React.isValidElement(cell) &&
              cell.type === "th" &&
              cell.props["data-sortable"]
            ) {
              return (
                <SortableHeader
                  field={cell.props["data-sortable"]}
                  currentSortBy={sortBy}
                  currentSortOrder={sortOrder}
                  onSort={onSort}
                >
                  {cell.props.children}
                </SortableHeader>
              );
            }
            return cell;
          })
        );
      }
      return child;
    });

    return (
      <thead
        ref={ref}
        role="rowgroup"
        data-testid={dataTestId}
        className={cn("bg-gray-50", className)}
        {...props}
      >
        {enhancedChildren}
      </thead>
    );
  }
);

OrdersTableHeader.displayName = "OrdersTableHeader";