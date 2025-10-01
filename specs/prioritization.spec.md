# Especificación: Módulo de Gestión de Pedidos de Restaurante

## 1. Resumen de la Aplicación

Este módulo permite al personal del restaurante visualizar, filtrar y priorizar los pedidos entrantes. El objetivo es optimizar el flujo de trabajo de la cocina y asegurar que los pedidos más importantes se atiendan primero.

## 2. Personas (Usuarios)

*   **Jefe de Cocina/Gerente:** Responsable de supervisar la operación y tomar decisiones sobre la prioridad de los pedidos.

## 3. Viajes del Usuario (User Journeys)

Estos describen las interacciones clave que los usuarios tendrán con el módulo [4].

### 3.1. Visualización y Filtrado de Pedidos

El usuario necesita una vista general y rápida de todos los pedidos activos para evaluar la carga de trabajo.

*   **Dado** que un usuario ha iniciado sesión en el sistema,
*   **Cuando** navega al módulo de "Gestión de Pedidos",
*   **Entonces** ve una tabla que muestra una lista de todos los pedidos actuales.
*   **Y** la tabla muestra columnas como: `ID de Pedido`, `Mesa`, `Platillos`, `Hora del Pedido`, `Estado` y `Prioridad`.

### 3.2. Aplicar Filtros a la Tabla

Para manejar un gran volumen, el usuario necesita encontrar pedidos específicos rápidamente.

*   **Dado** que el usuario está viendo la tabla de pedidos,
*   **Cuando** ingresa un valor en el campo de filtro para la columna `Estado` (ej. "En preparación"),
*   **Entonces** la tabla se actualiza automáticamente para mostrar solo los pedidos que coinciden con ese estado.
*   **Y** puede aplicar filtros en múltiples columnas simultáneamente.

### 3.3. Establecer Prioridad de Pedidos

El usuario necesita una forma de reorganizar el orden de los pedidos según la urgencia o la importancia.

*   **Dado** que el usuario está en la vista de la tabla de pedidos,
*   **Cuando** hace clic en el botón "Establecer Prioridad",
*   **Entonces** es redirigido a una nueva vista de "Priorización de Pedidos".
*   **Y** esta vista muestra cada pedido con más detalle (ej. notas del cliente, tiempo transcurrido).

### 3.4. Reordenar y Guardar Prioridad

En la vista de priorización, el usuario toma la decisión de cambiar el orden.

*   **Dado** que el usuario está en la vista de "Priorización de Pedidos",
*   **Cuando** arrastra y suelta un pedido para cambiar su posición en la lista,
*   **Entonces** el orden visual de los pedidos se actualiza.
*   **Y** cuando hace clic en el botón "Guardar",
*   **Entonces** es redirigido de vuelta a la vista de la tabla de pedidos.
*   **Y** la tabla ahora muestra los pedidos en el nuevo orden de prioridad establecido.

## 4. Requisitos Funcionales y Casos de Uso

Aquí detallamos un poco más el comportamiento esperado, usando el formato "Especificación por Ejemplo" (SBE), que es un enfoque colaborativo para definir requisitos [6].

### Escenario 1: Vista Inicial de Pedidos
*   **Título:** El usuario ve la lista de pedidos al entrar.
*   **Dado** un usuario del restaurante entra a la vista de gestión de pedidos.
*   **Cuando** la página carga.
*   **Entonces** se debe mostrar una tabla con los pedidos, ordenados por defecto según la hora de llegada.

### Escenario 2: Cambiar la Prioridad
*   **Título:** El usuario cambia el orden de prioridad de dos pedidos.
*   **Dado** que el usuario está en la vista de "Priorización de Pedidos" y ve "Pedido A" antes que "Pedido B".
*   **Cuando** arrastra "Pedido B" y lo suelta por encima de "Pedido A".
*   **Y** hace clic en "Guardar".
*   **Entonces** al regresar a la tabla principal, "Pedido B" debe aparecer antes que "Pedido A".