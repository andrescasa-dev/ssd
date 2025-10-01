# TASKS.md - Lista de Tareas de Desarrollo

## Resumen del Proyecto
Sistema de gestión y priorización de pedidos para restaurantes basado en Spec Driven Development (SDD) con React, Next.js, TypeScript y TanStack Query.

---

## FASE 1: Configuración Base y Estructura del Proyecto

### 1.1 Configuración Inicial del Proyecto

- [ ] **Configurar Herramientas de Desarrollo**
  - [ ] Instalar y configurar TanStack Query
  - [ ] Instalar y configurar Axios
  - [ ] Instalar y configurar Zod para validación
  - [ ] Configurar Jest y React Testing Library

- [ ] **Crear Estructura de Carpetas Modular**
  - [ ] Crear carpeta `src/core/` con subcarpetas (components, utils, schemas, adapters, services, hooks, context, types)
  - [ ] Crear carpeta `src/modules/orders/` con estructura completa
  - [ ] Crear carpeta `src/lib/` para configuraciones globales
  - [ ] Configurar barrel exports en cada carpeta

### 1.2 Configuración de Tipos y Esquemas Base
- [ ] **(Datos) Definir tipos TypeScript base**
  - [ ] Crear tipos para Order, Dish, OrderStatus, Priority
  - [ ] Crear tipos para filtros (OrderFilters)
  - [ ] Crear tipos para respuestas de API
  - [ ] Crear tipos para errores

- [ ] **(Datos) Crear esquemas Zod**
  - [ ] Esquema de validación para Order
  - [ ] Esquema de validación para OrderFilters
  - [ ] Esquema de validación para UpdatePriorityRequest
  - [ ] Esquemas de validación para respuestas de API

---

## FASE 2: Servicios e Infraestructura Base

### 2.1 Configuración de API y Servicios
- [ ] **(Datos) Configurar cliente HTTP base**
  - [ ] Crear instancia de Axios con configuración base
  - [ ] Configurar interceptores para manejo de errores
  - [ ] Configurar headers por defecto

- [ ] **(Datos) Implementar servicios de API**
  - [ ] Crear servicio base para llamadas HTTP
  - [ ] Implementar servicio para obtener pedidos (GET /orders)
  - [ ] Implementar servicio para actualizar prioridad (PUT /orders/priority)
  - [ ] Configurar TanStack Query con providers

- [ ] **(Datos) Crear adapters de datos**
  - [ ] Adapter para transformar respuestas de API a modelos internos
  - [ ] Adapter para transformar datos internos a formato de API
  - [ ] Adapter para mapear estados y prioridades

### 2.2 Hooks Base y Utilidades
- [ ] **(Datos) Crear hooks genéricos**
  - [ ] Hook genérico para operaciones de API con TanStack Query
  - [ ] Hook para manejo de localStorage
  - [ ] Hook para validación de formularios
  - [ ] Hook para manejo de errores

- [ ] **(Datos) Crear utilidades base**
  - [ ] Utilidades para formateo de fechas
  - [ ] Utilidades para validación
  - [ ] Constantes para estados y prioridades
  - [ ] Utilidades para transformación de datos

---

## FASE 3: Componentes UI Base (Core)

### 3.1 Componentes Base Reutilizables
- [ ] **(UI) Crear componente Button**
  - [ ] Props para variantes (primary, secondary, danger)
  - [ ] Props para tamaños (sm, md, lg)
  - [ ] Props para estados (loading, disabled)
  - [ ] Tests unitarios

- [ ] **(UI) Crear componente Table**
  - [ ] Estructura base con thead, tbody, tfoot
  - [ ] Props para columnas configurables
  - [ ] Props para datos
  - [ ] Tests unitarios

- [ ] **(UI) Crear componente Modal**
  - [ ] Props para mostrar/ocultar
  - [ ] Props para título y contenido
  - [ ] Props para botones de acción
  - [ ] Tests unitarios

- [ ] **(UI) Crear componente Badge**
  - [ ] Props para variantes de color
  - [ ] Props para tamaños
  - [ ] Tests unitarios

- [ ] **(UI) Crear componente LoadingSpinner**
  - [ ] Props para tamaños
  - [ ] Props para colores
  - [ ] Tests unitarios

- [ ] **(UI) Crear componente ErrorMessage**
  - [ ] Props para mensaje de error
  - [ ] Props para tipo de error
  - [ ] Tests unitarios

### 3.2 Componentes de Layout
- [ ] **(UI) Crear componente Header**
  - [ ] Título de la aplicación
  - [ ] Navegación básica
  - [ ] Tests unitarios

- [ ] **(UI) Crear componente Layout principal**
  - [ ] Estructura base de la aplicación
  - [ ] Integración con Header
  - [ ] Tests unitarios

---

## FASE 4: Vista Principal de Pedidos (User Journey 1)

### 4.1 Componentes de Tabla de Pedidos
- [ ] **(UI) Crear componente OrdersTable (Compound Component)**
  - [ ] Estructura base con children
  - [ ] Props para configuración
  - [ ] Tests unitarios

- [ ] **(UI) Crear componente OrdersTableHeader**
  - [ ] Encabezados de columnas estáticos
  - [ ] Props para columnas configurables
  - [ ] Tests unitarios

- [ ] **(UI) Crear componente OrdersTableRow**
  - [ ] Estructura de fila
  - [ ] Props para datos de pedido
  - [ ] Tests unitarios

- [ ] **(UI) Crear componente OrdersTableBody**
  - [ ] Renderizado de múltiples filas
  - [ ] Props para lista de pedidos
  - [ ] Tests unitarios

### 4.2 Componentes de Datos de Pedido
- [ ] **(UI) Crear componente OrderStatusBadge**
  - [ ] Mapeo de estados a colores
  - [ ] Props para estado
  - [ ] Tests unitarios

- [ ] **(UI) Crear componente PriorityBadge**
  - [ ] Mapeo de prioridades a estilos
  - [ ] Props para prioridad
  - [ ] Tests unitarios

- [ ] **(UI) Crear componente OrderTime**
  - [ ] Formateo de fecha/hora
  - [ ] Props para timestamp
  - [ ] Tests unitarios

- [ ] **(UI) Crear componente DishesList**
  - [ ] Lista de platillos
  - [ ] Props para array de dishes
  - [ ] Tests unitarios

### 4.3 Integración de Datos
- [ ] **(Datos) Crear hook useOrders**
  - [ ] Integración con TanStack Query
  - [ ] Manejo de estados de carga y error
  - [ ] Tests unitarios

- [ ] **(Integración) Conectar datos a la tabla**
  - [ ] Poblar OrdersTable con datos reales
  - [ ] Manejar estado de carga
  - [ ] Manejar estado de error
  - [ ] Tests de integración

---

## FASE 5: Sistema de Filtros (User Journey 2)

### 5.1 Componentes de Filtros
- [ ] **(UI) Crear componente OrdersTableFilters**
  - [ ] Estructura base de filtros
  - [ ] Props para filtros actuales
  - [ ] Props para callbacks de cambio
  - [ ] Tests unitarios

- [ ] **(UI) Crear componente FilterSelect**
  - [ ] Select para estado de pedido
  - [ ] Select para prioridad
  - [ ] Props para opciones y valor
  - [ ] Tests unitarios

- [ ] **(UI) Crear componente FilterInput**
  - [ ] Input para número de mesa
  - [ ] Input para rango de fechas
  - [ ] Props para tipo y validación
  - [ ] Tests unitarios

- [ ] **(UI) Crear componente FilterButton**
  - [ ] Botón para aplicar filtros
  - [ ] Botón para limpiar filtros
  - [ ] Props para acciones
  - [ ] Tests unitarios

### 5.2 Lógica de Filtros
- [ ] **(Datos) Crear hook useOrderFilters**
  - [ ] Estado de filtros
  - [ ] Funciones para actualizar filtros
  - [ ] Validación de filtros
  - [ ] Tests unitarios

- [ ] **(Datos) Implementar lógica de filtrado**
  - [ ] Filtrado por estado
  - [ ] Filtrado por mesa
  - [ ] Filtrado por prioridad
  - [ ] Filtrado por rango de fechas
  - [ ] Tests unitarios

- [ ] **(Integración) Conectar filtros a la tabla**
  - [ ] Aplicar filtros a la consulta de datos
  - [ ] Actualizar tabla cuando cambien filtros
  - [ ] Tests de integración

---

## FASE 6: Flujo de Priorización (User Journey 3 & 4)

### 6.1 Componentes de Priorización
- [ ] **(UI) Crear componente PriorityManager**
  - [ ] Estructura base del gestor
  - [ ] Props para pedidos
  - [ ] Props para callbacks
  - [ ] Tests unitarios

- [ ] **(UI) Crear componente PriorityList**
  - [ ] Lista ordenable de pedidos
  - [ ] Props para lista de pedidos
  - [ ] Tests unitarios

- [ ] **(UI) Crear componente PriorityItem**
  - [ ] Item individual de prioridad
  - [ ] Props para datos de pedido
  - [ ] Props para posición
  - [ ] Tests unitarios

- [ ] **(UI) Crear componente DragHandle**
  - [ ] Handle para arrastrar
  - [ ] Indicadores visuales
  - [ ] Tests unitarios

### 6.2 Funcionalidad de Drag & Drop
- [ ] **(UI) Implementar drag & drop**
  - [ ] Usar react-beautiful-dnd o similar
  - [ ] Lógica de reordenamiento
  - [ ] Indicadores visuales
  - [ ] Tests unitarios

- [ ] **(UI) Crear componente PriorityActions**
  - [ ] Botón "Guardar" prioridad
  - [ ] Botón "Cancelar" cambios
  - [ ] Props para acciones
  - [ ] Tests unitarios

### 6.3 Lógica de Priorización
- [ ] **(Datos) Crear hook usePriority**
  - [ ] Estado de prioridades
  - [ ] Funciones para reordenar
  - [ ] Validación de cambios
  - [ ] Tests unitarios

- [ ] **(Datos) Implementar lógica de priorización**
  - [ ] Cálculo de nuevo orden
  - [ ] Validación de cambios
  - [ ] Optimistic updates
  - [ ] Tests unitarios

- [ ] **(Integración) Conectar priorización a API**
  - [ ] Envío de cambios a API
  - [ ] Actualización de datos locales
  - [ ] Manejo de errores
  - [ ] Tests de integración

---

## FASE 7: Estados de UI y Manejo de Errores

### 7.1 Estados de Carga
- [ ] **(UI) Implementar estado de carga**
  - [ ] Loading spinner en tabla
  - [ ] Skeleton loading para filas
  - [ ] Loading states en botones
  - [ ] Tests unitarios

- [ ] **(UI) Implementar estado vacío**
  - [ ] Mensaje cuando no hay pedidos
  - [ ] Ilustración o icono
  - [ ] Call to action
  - [ ] Tests unitarios

### 7.2 Manejo de Errores
- [ ] **(UI) Implementar manejo de errores**
  - [ ] Error boundary para errores de renderizado
  - [ ] Mensajes de error específicos
  - [ ] Botones de retry
  - [ ] Tests unitarios

- [ ] **(Datos) Implementar lógica de errores**
  - [ ] Clasificación de errores
  - [ ] Mensajes de error apropiados
  - [ ] Estrategias de retry
  - [ ] Tests unitarios

---

## FASE 8: Context y Estado Global

### 8.1 Context Providers
- [ ] **(Datos) Crear OrdersContext**
  - [ ] Estado global de pedidos
  - [ ] Funciones para actualizar estado
  - [ ] Provider component
  - [ ] Tests unitarios

- [ ] **(Datos) Crear FiltersContext**
  - [ ] Estado global de filtros
  - [ ] Funciones para actualizar filtros
  - [ ] Provider component
  - [ ] Tests unitarios

- [ ] **(Datos) Crear PriorityContext**
  - [ ] Estado global de prioridades
  - [ ] Funciones para actualizar prioridades
  - [ ] Provider component
  - [ ] Tests unitarios

### 8.2 Hooks de Context
- [ ] **(Datos) Crear hooks de context**
  - [ ] useOrdersContext
  - [ ] useFiltersContext
  - [ ] usePriorityContext
  - [ ] Tests unitarios

---

## FASE 9: Páginas y Navegación

### 9.1 Páginas Principales
- [ ] **(UI) Crear página principal de pedidos**
  - [ ] Integración de todos los componentes
  - [ ] Layout responsivo
  - [ ] Tests de integración

- [ ] **(UI) Crear página de priorización**
  - [ ] Vista dedicada para priorización
  - [ ] Navegación entre páginas
  - [ ] Tests de integración

### 9.2 Navegación
- [ ] **(UI) Implementar navegación**
  - [ ] Botón para ir a priorización
  - [ ] Botón para volver a tabla
  - [ ] Breadcrumbs
  - [ ] Tests unitarios

---

## FASE 10: Testing y Optimización

### 10.1 Tests de Integración
- [ ] **(Testing) Tests de flujos completos**
  - [ ] Flujo de visualización de pedidos
  - [ ] Flujo de filtrado
  - [ ] Flujo de priorización
  - [ ] Tests E2E

### 10.2 Optimización
- [ ] **(Optimización) Optimizar performance**
  - [ ] Memoización de componentes
  - [ ] Lazy loading
  - [ ] Optimización de re-renders
  - [ ] Tests de performance

### 10.3 Documentación
- [ ] **(Documentación) Documentar componentes**
  - [ ] JSDoc para funciones
  - [ ] Storybook para componentes
  - [ ] README actualizado
  - [ ] Guías de uso

---

## Criterios de Aceptación por Fase

### Fase 1-2: Configuración Base
- ✅ Proyecto configurado y funcionando
- ✅ Estructura de carpetas implementada
- ✅ Tipos y esquemas definidos
- ✅ Servicios base funcionando

### Fase 3-4: Vista Principal
- ✅ Tabla de pedidos mostrando datos
- ✅ Componentes base reutilizables
- ✅ Estados de carga y error manejados
- ✅ Tests unitarios pasando

### Fase 5: Filtros
- ✅ Filtros funcionando correctamente
- ✅ Tabla se actualiza con filtros
- ✅ Validación de filtros
- ✅ Tests de integración pasando

### Fase 6: Priorización
- ✅ Drag & drop funcionando
- ✅ Cambios se guardan en API
- ✅ Navegación entre vistas
- ✅ Tests E2E pasando

### Fase 7-10: Pulimiento
- ✅ Todos los estados de UI manejados
- ✅ Performance optimizada
- ✅ Documentación completa
- ✅ Tests de regresión pasando

---

## Notas de Desarrollo

### Principios TDD
- Escribir tests antes de implementar funcionalidad
- Mantener tests simples y enfocados
- Refactorizar después de hacer pasar tests
- Mantener cobertura de tests alta (>80%)

### Convenciones
- Usar prefijos (UI) y (Datos) para clasificar tareas
- Cada tarea debe ser completable en 1-2 horas
- Incluir tests unitarios para cada componente
- Seguir principios de Clean Code

### Herramientas
- TanStack Query para data fetching
- React Testing Library para tests
- Tailwind CSS para estilos
- TypeScript para type safety
- Zod para validación
