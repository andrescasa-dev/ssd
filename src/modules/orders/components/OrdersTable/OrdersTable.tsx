/**
 * Componente OrdersTable (Compound Component)
 * Tabla para mostrar pedidos con estados de carga, error y vacío
 */

import React from "react";
import { cn } from "../../../../core/utils/cn";

export interface OrdersTableProps {
  children: React.ReactNode;
  loading?: boolean;
  error?: string;
  empty?: boolean;
  onRetry?: () => void;
  className?: string;
  "data-testid"?: string;
  "aria-label"?: string;
}

const LoadingSpinner = () => (
  <svg
    data-testid="loading-spinner"
    className="animate-spin h-6 w-6 text-blue-600"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
  >
    <circle
      className="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="4"
    />
    <path
      className="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
    />
  </svg>
);

const EmptyIllustration = () => (
  <div
    data-testid="empty-illustration"
    className="flex flex-col items-center justify-center py-12"
  >
    <svg
      className="w-16 h-16 text-gray-400 mb-4"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
      />
    </svg>
    <p className="text-gray-500 text-lg">No hay pedidos disponibles</p>
  </div>
);

const LoadingState = () => (
  <div className="flex flex-col items-center justify-center py-12">
    <LoadingSpinner />
    <p className="mt-4 text-gray-600">Cargando pedidos...</p>
  </div>
);

const ErrorState = ({
  error,
  onRetry,
}: {
  error: string;
  onRetry?: () => void;
}) => (
  <div className="flex flex-col items-center justify-center py-12">
    <div className="text-red-600 mb-4">
      <svg
        className="w-16 h-16"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.268 19.5c-.77.833.192 2.5 1.732 2.5z"
        />
      </svg>
    </div>
    <p className="text-red-600 text-lg mb-4">{error}</p>
    {onRetry && (
      <button
        onClick={onRetry}
        className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500"
      >
        Reintentar
      </button>
    )}
  </div>
);

export const OrdersTable = React.forwardRef<HTMLTableElement, OrdersTableProps>(
  (
    {
      children,
      loading = false,
      error,
      empty = false,
      onRetry,
      className,
      "data-testid": dataTestId,
      "aria-label": ariaLabel,
      ...props
    },
    ref
  ) => {
    // Determinar qué estado mostrar (prioridad: loading > error > empty)
    const showLoading = loading;
    const showError = !loading && error;
    const showEmpty = !loading && !error && empty;

    return (
      <div className="w-full">
        {showLoading && (
          <div role="status" aria-live="polite">
            <LoadingState />
          </div>
        )}

        {showError && <ErrorState error={error} onRetry={onRetry} />}

        {showEmpty && <EmptyIllustration />}

        {!showLoading && !showError && !showEmpty && (
          <div className="overflow-x-auto">
            <table
              ref={ref}
              role="table"
              aria-label={ariaLabel || "Tabla de pedidos"}
              data-testid={dataTestId}
              className={cn(
                "min-w-full divide-y divide-gray-200",
                "border border-gray-200 rounded-lg",
                className
              )}
              {...props}
            >
              {children}
            </table>
          </div>
        )}
      </div>
    );
  }
);

OrdersTable.displayName = "OrdersTable";
