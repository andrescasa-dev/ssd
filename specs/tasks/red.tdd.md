# RED TDD - Tareas de Fase Roja (Tests que Fallan)

## Resumen del Proyecto
Sistema de gestión y priorización de pedidos para restaurantes basado en Spec Driven Development (SDD) con React, Next.js, TypeScript y TanStack Query.

**Objetivo de la Fase Roja**: Escribir pruebas unitarias que fallen para establecer los requisitos claros antes de implementar la funcionalidad.

---

## FASE 1: Configuración Base y Estructura del Proyecto

### 1.1 Configuración Inicial del Proyecto

#### 🔴 RED-001: Configurar Jest y React Testing Library
- **Archivo**: `jest.config.js` y `setupTests.ts`
- **Objetivo**: Configurar el entorno de testing
- **Tests a escribir**:
  - [ ] Test de configuración de Jest que valide que las pruebas se ejecutan
  - [ ] Test de configuración de React Testing Library que valide que renderiza componentes
  - [ ] Test de configuración de mocks para APIs
- **Criterio de éxito**: Tests fallan porque la configuración no existe

#### 🔴 RED-002: Crear Estructura de Carpetas Modular
- **Archivo**: `src/core/components/ui/Button/Button.test.tsx`
- **Objetivo**: Validar que la estructura de carpetas está lista
- **Tests a escribir**:
  - [ ] Test que importe desde la estructura de carpetas esperada
  - [ ] Test que valide que los barrel exports funcionan
- **Criterio de éxito**: Tests fallan porque las carpetas no existen

### 1.2 Configuración de Tipos y Esquemas Base

#### 🔴 RED-003: Definir tipos TypeScript base
- **Archivo**: `src/core/types/common.test.ts`
- **Objetivo**: Validar tipos TypeScript
- **Tests a escribir**:
  - [ ] Test que valide el tipo `Order` con todas sus propiedades
  - [ ] Test que valide el tipo `Dish` con todas sus propiedades
  - [ ] Test que valide el tipo `OrderStatus` con valores enum
  - [ ] Test que valide el tipo `Priority` con valores enum
  - [ ] Test que valide el tipo `OrderFilters` con propiedades opcionales
  - [ ] Test que valide el tipo `ApiResponse` genérico
  - [ ] Test que valide el tipo `ErrorResponse` con estructura de error
- **Criterio de éxito**: Tests fallan porque los tipos no existen

#### 🔴 RED-004: Crear esquemas Zod
- **Archivo**: `src/core/schemas/common.test.ts`
- **Objetivo**: Validar esquemas de validación
- **Tests a escribir**:
  - [ ] Test que valide el esquema `orderSchema` con datos válidos
  - [ ] Test que valide el esquema `orderSchema` con datos inválidos
  - [ ] Test que valide el esquema `orderFiltersSchema` con filtros válidos
  - [ ] Test que valide el esquema `updatePriorityRequestSchema` con datos válidos
  - [ ] Test que valide el esquema `apiResponseSchema` con respuestas válidas
- **Criterio de éxito**: Tests fallan porque los esquemas no existen

---

## FASE 2: Servicios e Infraestructura Base

### 2.1 Configuración de API y Servicios

#### 🔴 RED-005: Configurar cliente HTTP base
- **Archivo**: `src/lib/api.test.ts`
- **Objetivo**: Validar configuración de Axios
- **Tests a escribir**:
  - [ ] Test que valide la instancia de Axios con configuración base
  - [ ] Test que valide interceptores de request
  - [ ] Test que valide interceptores de response
  - [ ] Test que valide manejo de errores HTTP
  - [ ] Test que valide headers por defecto
- **Criterio de éxito**: Tests fallan porque la configuración no existe

#### 🔴 RED-006: Implementar servicios de API
- **Archivo**: `src/core/services/api.service.test.ts`
- **Objetivo**: Validar servicios de API
- **Tests a escribir**:
  - [ ] Test que valide `getOrders` con parámetros de filtro
  - [ ] Test que valide `getOrders` con manejo de errores
  - [ ] Test que valide `updateOrderPriority` con datos válidos
  - [ ] Test que valide `updateOrderPriority` con datos inválidos
  - [ ] Test que valide retry automático en errores de red
- **Criterio de éxito**: Tests fallan porque los servicios no existen

#### 🔴 RED-007: Crear adapters de datos
- **Archivo**: `src/core/adapters/api-adapter.test.ts`
- **Objetivo**: Validar transformación de datos
- **Tests a escribir**:
  - [ ] Test que valide transformación de respuesta API a modelo Order
  - [ ] Test que valide transformación de modelo Order a request API
  - [ ] Test que valide mapeo de estados de pedido
  - [ ] Test que valide mapeo de prioridades
  - [ ] Test que valide manejo de datos faltantes
- **Criterio de éxito**: Tests fallan porque los adapters no existen

### 2.2 Hooks Base y Utilidades

#### 🔴 RED-008: Crear hooks genéricos
- **Archivo**: `src/core/hooks/use-api.test.ts`
- **Objetivo**: Validar hooks de API
- **Tests a escribir**:
  - [ ] Test que valide `useApi` con TanStack Query
  - [ ] Test que valide `useLocalStorage` con persistencia
  - [ ] Test que valide `useFormValidation` con Zod
  - [ ] Test que valide `useErrorHandler` con diferentes tipos de error
- **Criterio de éxito**: Tests fallan porque los hooks no existen

#### 🔴 RED-009: Crear utilidades base
- **Archivo**: `src/core/utils/date.test.ts`
- **Objetivo**: Validar utilidades
- **Tests a escribir**:
  - [ ] Test que valide `formatOrderTime` con diferentes formatos
  - [ ] Test que valide `calculateElapsedTime` con timestamps
  - [ ] Test que valide `validateOrderFilters` con filtros
  - [ ] Test que valide `transformOrderData` con datos de API
- **Criterio de éxito**: Tests fallan porque las utilidades no existen

---

## FASE 3: Componentes UI Base (Core)

### 3.1 Componentes Base Reutilizables

#### 🔴 RED-010: Crear componente Button
- **Archivo**: `src/core/components/ui/Button/Button.test.tsx`
- **Objetivo**: Validar componente Button
- **Tests a escribir**:
  - [ ] Test que renderice botón con texto
  - [ ] Test que aplique variantes (primary, secondary, danger)
  - [ ] Test que aplique tamaños (sm, md, lg)
  - [ ] Test que maneje estado disabled
  - [ ] Test que maneje estado loading
  - [ ] Test que ejecute onClick
  - [ ] Test que tenga atributos ARIA apropiados
- **Criterio de éxito**: Tests fallan porque el componente no existe

#### 🔴 RED-011: Crear componente Table
- **Archivo**: `src/core/components/ui/Table/Table.test.tsx`
- **Objetivo**: Validar componente Table
- **Tests a escribir**:
  - [ ] Test que renderice tabla con thead, tbody, tfoot
  - [ ] Test que renderice columnas configurables
  - [ ] Test que renderice datos en filas
  - [ ] Test que maneje tabla vacía
  - [ ] Test que tenga accesibilidad apropiada
- **Criterio de éxito**: Tests fallan porque el componente no existe

#### 🔴 RED-012: Crear componente Modal
- **Archivo**: `src/core/components/ui/Modal/Modal.test.tsx`
- **Objetivo**: Validar componente Modal
- **Tests a escribir**:
  - [ ] Test que renderice modal cuando isOpen es true
  - [ ] Test que oculte modal cuando isOpen es false
  - [ ] Test que renderice título y contenido
  - [ ] Test que maneje botones de acción
  - [ ] Test que cierre con ESC
  - [ ] Test que tenga focus trap
- **Criterio de éxito**: Tests fallan porque el componente no existe

#### 🔴 RED-013: Crear componente Badge
- **Archivo**: `src/core/components/ui/Badge/Badge.test.tsx`
- **Objetivo**: Validar componente Badge
- **Tests a escribir**:
  - [ ] Test que renderice badge con texto
  - [ ] Test que aplique variantes de color
  - [ ] Test que aplique tamaños
  - [ ] Test que maneje contenido vacío
- **Criterio de éxito**: Tests fallan porque el componente no existe

#### 🔴 RED-014: Crear componente LoadingSpinner
- **Archivo**: `src/core/components/ui/LoadingSpinner/LoadingSpinner.test.tsx`
- **Objetivo**: Validar componente LoadingSpinner
- **Tests a escribir**:
  - [ ] Test que renderice spinner
  - [ ] Test que aplique tamaños
  - [ ] Test que aplique colores
  - [ ] Test que tenga atributos ARIA apropiados
- **Criterio de éxito**: Tests fallan porque el componente no existe

#### 🔴 RED-015: Crear componente ErrorMessage
- **Archivo**: `src/core/components/ui/ErrorMessage/ErrorMessage.test.tsx`
- **Objetivo**: Validar componente ErrorMessage
- **Tests a escribir**:
  - [ ] Test que renderice mensaje de error
  - [ ] Test que aplique tipo de error
  - [ ] Test que maneje mensaje vacío
  - [ ] Test que tenga accesibilidad apropiada
- **Criterio de éxito**: Tests fallan porque el componente no existe

### 3.2 Componentes de Layout

#### 🔴 RED-016: Crear componente Header
- **Archivo**: `src/core/components/layout/Header/Header.test.tsx`
- **Objetivo**: Validar componente Header
- **Tests a escribir**:
  - [ ] Test que renderice título de la aplicación
  - [ ] Test que renderice navegación básica
  - [ ] Test que maneje responsive design
- **Criterio de éxito**: Tests fallan porque el componente no existe

#### 🔴 RED-017: Crear componente Layout principal
- **Archivo**: `src/core/components/layout/Layout/Layout.test.tsx`
- **Objetivo**: Validar componente Layout
- **Tests a escribir**:
  - [ ] Test que renderice estructura base
  - [ ] Test que integre Header
  - [ ] Test que renderice children
  - [ ] Test que maneje responsive design
- **Criterio de éxito**: Tests fallan porque el componente no existe

---

## FASE 4: Vista Principal de Pedidos (User Journey 1)

### 4.1 Componentes de Tabla de Pedidos

#### 🔴 RED-018: Crear componente OrdersTable (Compound Component)
- **Archivo**: `src/modules/orders/components/OrdersTable/OrdersTable.test.tsx`
- **Objetivo**: Validar componente OrdersTable
- **Tests a escribir**:
  - [ ] Test que renderice estructura base con children
  - [ ] Test que maneje configuración de columnas
  - [ ] Test que renderice estado de carga
  - [ ] Test que renderice estado de error
  - [ ] Test que renderice estado vacío
- **Criterio de éxito**: Tests fallan porque el componente no existe

#### 🔴 RED-019: Crear componente OrdersTableHeader
- **Archivo**: `src/modules/orders/components/OrdersTable/OrdersTableHeader.test.tsx`
- **Objetivo**: Validar componente OrdersTableHeader
- **Tests a escribir**:
  - [ ] Test que renderice encabezados estáticos
  - [ ] Test que renderice columnas configurables
  - [ ] Test que maneje ordenamiento
- **Criterio de éxito**: Tests fallan porque el componente no existe

#### 🔴 RED-020: Crear componente OrdersTableRow
- **Archivo**: `src/modules/orders/components/OrdersTable/OrdersTableRow.test.tsx`
- **Objetivo**: Validar componente OrdersTableRow
- **Tests a escribir**:
  - [ ] Test que renderice fila con datos de pedido
  - [ ] Test que renderice todas las columnas
  - [ ] Test que maneje datos faltantes
- **Criterio de éxito**: Tests fallan porque el componente no existe

#### 🔴 RED-021: Crear componente OrdersTableBody
- **Archivo**: `src/modules/orders/components/OrdersTable/OrdersTableBody.test.tsx`
- **Objetivo**: Validar componente OrdersTableBody
- **Tests a escribir**:
  - [ ] Test que renderice múltiples filas
  - [ ] Test que maneje lista vacía
  - [ ] Test que renderice loading state
- **Criterio de éxito**: Tests fallan porque el componente no existe

### 4.2 Componentes de Datos de Pedido

#### 🔴 RED-022: Crear componente OrderStatusBadge
- **Archivo**: `src/modules/orders/components/OrderStatusBadge/OrderStatusBadge.test.tsx`
- **Objetivo**: Validar componente OrderStatusBadge
- **Tests a escribir**:
  - [ ] Test que renderice badge con estado
  - [ ] Test que mapee estados a colores
  - [ ] Test que maneje estados inválidos
- **Criterio de éxito**: Tests fallan porque el componente no existe

#### 🔴 RED-023: Crear componente PriorityBadge
- **Archivo**: `src/modules/orders/components/PriorityBadge/PriorityBadge.test.tsx`
- **Objetivo**: Validar componente PriorityBadge
- **Tests a escribir**:
  - [ ] Test que renderice badge con prioridad
  - [ ] Test que mapee prioridades a estilos
  - [ ] Test que maneje prioridades inválidas
- **Criterio de éxito**: Tests fallan porque el componente no existe

#### 🔴 RED-024: Crear componente OrderTime
- **Archivo**: `src/modules/orders/components/OrderTime/OrderTime.test.tsx`
- **Objetivo**: Validar componente OrderTime
- **Tests a escribir**:
  - [ ] Test que formatee fecha/hora correctamente
  - [ ] Test que maneje diferentes formatos
  - [ ] Test que calcule tiempo transcurrido
- **Criterio de éxito**: Tests fallan porque el componente no existe

#### 🔴 RED-025: Crear componente DishesList
- **Archivo**: `src/modules/orders/components/DishesList/DishesList.test.tsx`
- **Objetivo**: Validar componente DishesList
- **Tests a escribir**:
  - [ ] Test que renderice lista de platillos
  - [ ] Test que maneje lista vacía
  - [ ] Test que renderice cantidad y nombre
- **Criterio de éxito**: Tests fallan porque el componente no existe

### 4.3 Integración de Datos

#### 🔴 RED-026: Crear hook useOrders
- **Archivo**: `src/modules/orders/hooks/use-orders.test.ts`
- **Objetivo**: Validar hook useOrders
- **Tests a escribir**:
  - [ ] Test que integre con TanStack Query
  - [ ] Test que maneje estado de carga
  - [ ] Test que maneje estado de error
  - [ ] Test que retorne datos de pedidos
- **Criterio de éxito**: Tests fallan porque el hook no existe

#### 🔴 RED-027: Conectar datos a la tabla
- **Archivo**: `src/modules/orders/components/OrdersTable/OrdersTable.integration.test.tsx`
- **Objetivo**: Validar integración de datos
- **Tests a escribir**:
  - [ ] Test que poblar OrdersTable con datos reales
  - [ ] Test que manejar estado de carga
  - [ ] Test que manejar estado de error
- **Criterio de éxito**: Tests fallan porque la integración no existe

---

## FASE 5: Sistema de Filtros (User Journey 2)

### 5.1 Componentes de Filtros

#### 🔴 RED-028: Crear componente OrdersTableFilters
- **Archivo**: `src/modules/orders/components/OrdersTable/OrdersTableFilters.test.tsx`
- **Objetivo**: Validar componente OrdersTableFilters
- **Tests a escribir**:
  - [ ] Test que renderice estructura base de filtros
  - [ ] Test que maneje filtros actuales
  - [ ] Test que ejecute callbacks de cambio
- **Criterio de éxito**: Tests fallan porque el componente no existe

#### 🔴 RED-029: Crear componente FilterSelect
- **Archivo**: `src/modules/orders/components/FilterSelect/FilterSelect.test.tsx`
- **Objetivo**: Validar componente FilterSelect
- **Tests a escribir**:
  - [ ] Test que renderice select para estado de pedido
  - [ ] Test que renderice select para prioridad
  - [ ] Test que maneje opciones y valor
- **Criterio de éxito**: Tests fallan porque el componente no existe

#### 🔴 RED-030: Crear componente FilterInput
- **Archivo**: `src/modules/orders/components/FilterInput/FilterInput.test.tsx`
- **Objetivo**: Validar componente FilterInput
- **Tests a escribir**:
  - [ ] Test que renderice input para número de mesa
  - [ ] Test que renderice input para rango de fechas
  - [ ] Test que maneje validación
- **Criterio de éxito**: Tests fallan porque el componente no existe

#### 🔴 RED-031: Crear componente FilterButton
- **Archivo**: `src/modules/orders/components/FilterButton/FilterButton.test.tsx`
- **Objetivo**: Validar componente FilterButton
- **Tests a escribir**:
  - [ ] Test que renderice botón para aplicar filtros
  - [ ] Test que renderice botón para limpiar filtros
  - [ ] Test que ejecute acciones
- **Criterio de éxito**: Tests fallan porque el componente no existe

### 5.2 Lógica de Filtros

#### 🔴 RED-032: Crear hook useOrderFilters
- **Archivo**: `src/modules/orders/hooks/use-order-filters.test.ts`
- **Objetivo**: Validar hook useOrderFilters
- **Tests a escribir**:
  - [ ] Test que maneje estado de filtros
  - [ ] Test que actualice filtros
  - [ ] Test que valide filtros
- **Criterio de éxito**: Tests fallan porque el hook no existe

#### 🔴 RED-033: Implementar lógica de filtrado
- **Archivo**: `src/modules/orders/utils/order-helpers.test.ts`
- **Objetivo**: Validar lógica de filtrado
- **Tests a escribir**:
  - [ ] Test que filtre por estado
  - [ ] Test que filtre por mesa
  - [ ] Test que filtre por prioridad
  - [ ] Test que filtre por rango de fechas
- **Criterio de éxito**: Tests fallan porque la lógica no existe

#### 🔴 RED-034: Conectar filtros a la tabla
- **Archivo**: `src/modules/orders/components/OrdersTable/OrdersTable.filters.integration.test.tsx`
- **Objetivo**: Validar integración de filtros
- **Tests a escribir**:
  - [ ] Test que aplique filtros a la consulta
  - [ ] Test que actualice tabla cuando cambien filtros
- **Criterio de éxito**: Tests fallan porque la integración no existe

---

## FASE 6: Flujo de Priorización (User Journey 3 & 4)

### 6.1 Componentes de Priorización

#### 🔴 RED-035: Crear componente PriorityManager
- **Archivo**: `src/modules/orders/components/PriorityManager/PriorityManager.test.tsx`
- **Objetivo**: Validar componente PriorityManager
- **Tests a escribir**:
  - [ ] Test que renderice estructura base del gestor
  - [ ] Test que maneje pedidos
  - [ ] Test que ejecute callbacks
- **Criterio de éxito**: Tests fallan porque el componente no existe

#### 🔴 RED-036: Crear componente PriorityList
- **Archivo**: `src/modules/orders/components/PriorityManager/PriorityList.test.tsx`
- **Objetivo**: Validar componente PriorityList
- **Tests a escribir**:
  - [ ] Test que renderice lista ordenable de pedidos
  - [ ] Test que maneje lista de pedidos
- **Criterio de éxito**: Tests fallan porque el componente no existe

#### 🔴 RED-037: Crear componente PriorityItem
- **Archivo**: `src/modules/orders/components/PriorityManager/PriorityItem.test.tsx`
- **Objetivo**: Validar componente PriorityItem
- **Tests a escribir**:
  - [ ] Test que renderice item individual de prioridad
  - [ ] Test que maneje datos de pedido
  - [ ] Test que maneje posición
- **Criterio de éxito**: Tests fallan porque el componente no existe

#### 🔴 RED-038: Crear componente DragHandle
- **Archivo**: `src/modules/orders/components/PriorityManager/DragHandle.test.tsx`
- **Objetivo**: Validar componente DragHandle
- **Tests a escribir**:
  - [ ] Test que renderice handle para arrastrar
  - [ ] Test que muestre indicadores visuales
- **Criterio de éxito**: Tests fallan porque el componente no existe

### 6.2 Funcionalidad de Drag & Drop

#### 🔴 RED-039: Implementar drag & drop
- **Archivo**: `src/modules/orders/components/PriorityManager/PriorityList.drag.test.tsx`
- **Objetivo**: Validar funcionalidad de drag & drop
- **Tests a escribir**:
  - [ ] Test que permita arrastrar y soltar items
  - [ ] Test que reordene lista
  - [ ] Test que muestre indicadores visuales
- **Criterio de éxito**: Tests fallan porque la funcionalidad no existe

#### 🔴 RED-040: Crear componente PriorityActions
- **Archivo**: `src/modules/orders/components/PriorityManager/PriorityActions.test.tsx`
- **Objetivo**: Validar componente PriorityActions
- **Tests a escribir**:
  - [ ] Test que renderice botón "Guardar" prioridad
  - [ ] Test que renderice botón "Cancelar" cambios
  - [ ] Test que ejecute acciones
- **Criterio de éxito**: Tests fallan porque el componente no existe

### 6.3 Lógica de Priorización

#### 🔴 RED-041: Crear hook usePriority
- **Archivo**: `src/modules/orders/hooks/use-priority.test.ts`
- **Objetivo**: Validar hook usePriority
- **Tests a escribir**:
  - [ ] Test que maneje estado de prioridades
  - [ ] Test que reordene items
  - [ ] Test que valide cambios
- **Criterio de éxito**: Tests fallan porque el hook no existe

#### 🔴 RED-042: Implementar lógica de priorización
- **Archivo**: `src/modules/orders/utils/priority-helpers.test.ts`
- **Objetivo**: Validar lógica de priorización
- **Tests a escribir**:
  - [ ] Test que calcule nuevo orden
  - [ ] Test que valide cambios
  - [ ] Test que maneje optimistic updates
- **Criterio de éxito**: Tests fallan porque la lógica no existe

#### 🔴 RED-043: Conectar priorización a API
- **Archivo**: `src/modules/orders/components/PriorityManager/PriorityManager.integration.test.tsx`
- **Objetivo**: Validar integración de priorización
- **Tests a escribir**:
  - [ ] Test que envíe cambios a API
  - [ ] Test que actualice datos locales
  - [ ] Test que maneje errores
- **Criterio de éxito**: Tests fallan porque la integración no existe

---

## FASE 7: Estados de UI y Manejo de Errores

### 7.1 Estados de Carga

#### 🔴 RED-044: Implementar estado de carga
- **Archivo**: `src/modules/orders/components/OrdersTable/OrdersTable.loading.test.tsx`
- **Objetivo**: Validar estados de carga
- **Tests a escribir**:
  - [ ] Test que muestre loading spinner en tabla
  - [ ] Test que muestre skeleton loading para filas
  - [ ] Test que muestre loading states en botones
- **Criterio de éxito**: Tests fallan porque los estados no existen

#### 🔴 RED-045: Implementar estado vacío
- **Archivo**: `src/modules/orders/components/OrdersTable/OrdersTable.empty.test.tsx`
- **Objetivo**: Validar estado vacío
- **Tests a escribir**:
  - [ ] Test que muestre mensaje cuando no hay pedidos
  - [ ] Test que muestre ilustración o icono
  - [ ] Test que muestre call to action
- **Criterio de éxito**: Tests fallan porque el estado no existe

### 7.2 Manejo de Errores

#### 🔴 RED-046: Implementar manejo de errores
- **Archivo**: `src/core/components/ErrorBoundary/ErrorBoundary.test.tsx`
- **Objetivo**: Validar manejo de errores
- **Tests a escribir**:
  - [ ] Test que capture errores de renderizado
  - [ ] Test que muestre mensajes de error específicos
  - [ ] Test que muestre botones de retry
- **Criterio de éxito**: Tests fallan porque el componente no existe

#### 🔴 RED-047: Implementar lógica de errores
- **Archivo**: `src/core/utils/error-handler.test.ts`
- **Objetivo**: Validar lógica de errores
- **Tests a escribir**:
  - [ ] Test que clasifique errores
  - [ ] Test que genere mensajes apropiados
  - [ ] Test que maneje estrategias de retry
- **Criterio de éxito**: Tests fallan porque la lógica no existe

---

## FASE 8: Context y Estado Global

### 8.1 Context Providers

#### 🔴 RED-048: Crear OrdersContext
- **Archivo**: `src/modules/orders/context/orders-context.test.tsx`
- **Objetivo**: Validar OrdersContext
- **Tests a escribir**:
  - [ ] Test que provea estado global de pedidos
  - [ ] Test que provea funciones para actualizar estado
  - [ ] Test que renderice Provider component
- **Criterio de éxito**: Tests fallan porque el context no existe

#### 🔴 RED-049: Crear FiltersContext
- **Archivo**: `src/modules/orders/context/filters-context.test.tsx`
- **Objetivo**: Validar FiltersContext
- **Tests a escribir**:
  - [ ] Test que provea estado global de filtros
  - [ ] Test que provea funciones para actualizar filtros
  - [ ] Test que renderice Provider component
- **Criterio de éxito**: Tests fallan porque el context no existe

#### 🔴 RED-050: Crear PriorityContext
- **Archivo**: `src/modules/orders/context/priority-context.test.tsx`
- **Objetivo**: Validar PriorityContext
- **Tests a escribir**:
  - [ ] Test que provea estado global de prioridades
  - [ ] Test que provea funciones para actualizar prioridades
  - [ ] Test que renderice Provider component
- **Criterio de éxito**: Tests fallan porque el context no existe

### 8.2 Hooks de Context

#### 🔴 RED-051: Crear hooks de context
- **Archivo**: `src/modules/orders/hooks/use-orders-context.test.ts`
- **Objetivo**: Validar hooks de context
- **Tests a escribir**:
  - [ ] Test que valide `useOrdersContext`
  - [ ] Test que valide `useFiltersContext`
  - [ ] Test que valide `usePriorityContext`
- **Criterio de éxito**: Tests fallan porque los hooks no existen

---

## FASE 9: Páginas y Navegación

### 9.1 Páginas Principales

#### 🔴 RED-052: Crear página principal de pedidos
- **Archivo**: `src/app/orders/page.test.tsx`
- **Objetivo**: Validar página principal
- **Tests a escribir**:
  - [ ] Test que integre todos los componentes
  - [ ] Test que maneje layout responsivo
- **Criterio de éxito**: Tests fallan porque la página no existe

#### 🔴 RED-053: Crear página de priorización
- **Archivo**: `src/app/priority/page.test.tsx`
- **Objetivo**: Validar página de priorización
- **Tests a escribir**:
  - [ ] Test que renderice vista dedicada para priorización
  - [ ] Test que maneje navegación entre páginas
- **Criterio de éxito**: Tests fallan porque la página no existe

### 9.2 Navegación

#### 🔴 RED-054: Implementar navegación
- **Archivo**: `src/core/components/navigation/Navigation.test.tsx`
- **Objetivo**: Validar navegación
- **Tests a escribir**:
  - [ ] Test que renderice botón para ir a priorización
  - [ ] Test que renderice botón para volver a tabla
  - [ ] Test que renderice breadcrumbs
- **Criterio de éxito**: Tests fallan porque la navegación no existe

---

## FASE 10: Testing y Optimización

### 10.1 Tests de Integración

#### 🔴 RED-055: Tests de flujos completos
- **Archivo**: `src/app/orders/orders.e2e.test.tsx`
- **Objetivo**: Validar flujos completos
- **Tests a escribir**:
  - [ ] Test de flujo de visualización de pedidos
  - [ ] Test de flujo de filtrado
  - [ ] Test de flujo de priorización
- **Criterio de éxito**: Tests fallan porque los flujos no existen

### 10.2 Optimización

#### 🔴 RED-056: Optimizar performance
- **Archivo**: `src/core/components/ui/Button/Button.performance.test.tsx`
- **Objetivo**: Validar optimizaciones
- **Tests a escribir**:
  - [ ] Test de memoización de componentes
  - [ ] Test de lazy loading
  - [ ] Test de optimización de re-renders
- **Criterio de éxito**: Tests fallan porque las optimizaciones no existen

---

## Criterios de Éxito de la Fase Roja

### Para cada tarea RED-XXX:
- ✅ **Test se escribe y ejecuta**
- ✅ **Test FALLA (rojo)** - Confirma que la funcionalidad no existe
- ✅ **Test cubre todos los casos de uso especificados**
- ✅ **Test está bien estructurado y es legible**
- ✅ **Test usa sintaxis correcta de Jest y React Testing Library**

### Comandos para Ejecutar Tests:
```bash
# Ejecutar todos los tests
npm test

# Ejecutar tests específicos
npm test Button.test.tsx
npm test use-orders.test.ts
npm test OrdersTable.test.tsx

# Ejecutar tests con coverage
npm test -- --coverage

# Ejecutar tests en modo watch
npm test -- --watch
```

### Notas Importantes:
- **Cada test debe fallar inicialmente** - esto confirma que la funcionalidad no existe
- **Los tests deben ser específicos y detallados** - cubrir todos los casos edge
- **Usar React Testing Library** para tests de componentes
- **Usar Jest** para tests de utilidades y hooks
- **Mantener tests simples y enfocados** - un test por comportamiento
- **Seguir convenciones de naming** - `describe` para agrupar, `it` para casos específicos

---

## Orden de Implementación Recomendado

1. **FASE 1**: Configuración base (RED-001 a RED-004)
2. **FASE 2**: Servicios e infraestructura (RED-005 a RED-009)
3. **FASE 3**: Componentes UI base (RED-010 a RED-017)
4. **FASE 4**: Vista principal de pedidos (RED-018 a RED-027)
5. **FASE 5**: Sistema de filtros (RED-028 a RED-034)
6. **FASE 6**: Flujo de priorización (RED-035 a RED-043)
7. **FASE 7**: Estados de UI y errores (RED-044 a RED-047)
8. **FASE 8**: Context y estado global (RED-048 a RED-051)
9. **FASE 9**: Páginas y navegación (RED-052 a RED-054)
10. **FASE 10**: Testing y optimización (RED-055 a RED-056)

**Total de tareas de fase roja: 56 tareas**

Cada tarea está diseñada para ser completable en 1-2 horas y establece claramente los requisitos antes de la implementación.
