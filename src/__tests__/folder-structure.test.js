/**
 * RED-002: Test para validar la estructura de carpetas modular
 * Este test debe pasar después de crear la estructura de carpetas
 */

const fs = require("fs");
const path = require("path");

describe("Folder Structure", () => {
  const srcPath = path.join(__dirname, "..");

  describe("Core Module", () => {
    it("should have core directory", () => {
      const corePath = path.join(srcPath, "core");
      expect(fs.existsSync(corePath)).toBe(true);
    });

    it("should have core/components directory", () => {
      const componentsPath = path.join(srcPath, "core", "components");
      expect(fs.existsSync(componentsPath)).toBe(true);
    });

    it("should have core/components/ui directory", () => {
      const uiPath = path.join(srcPath, "core", "components", "ui");
      expect(fs.existsSync(uiPath)).toBe(true);
    });

    it("should have core/components/layout directory", () => {
      const layoutPath = path.join(srcPath, "core", "components", "layout");
      expect(fs.existsSync(layoutPath)).toBe(true);
    });

    it("should have core/utils directory", () => {
      const utilsPath = path.join(srcPath, "core", "utils");
      expect(fs.existsSync(utilsPath)).toBe(true);
    });

    it("should have core/schemas directory", () => {
      const schemasPath = path.join(srcPath, "core", "schemas");
      expect(fs.existsSync(schemasPath)).toBe(true);
    });

    it("should have core/adapters directory", () => {
      const adaptersPath = path.join(srcPath, "core", "adapters");
      expect(fs.existsSync(adaptersPath)).toBe(true);
    });

    it("should have core/services directory", () => {
      const servicesPath = path.join(srcPath, "core", "services");
      expect(fs.existsSync(servicesPath)).toBe(true);
    });

    it("should have core/hooks directory", () => {
      const hooksPath = path.join(srcPath, "core", "hooks");
      expect(fs.existsSync(hooksPath)).toBe(true);
    });

    it("should have core/context directory", () => {
      const contextPath = path.join(srcPath, "core", "context");
      expect(fs.existsSync(contextPath)).toBe(true);
    });

    it("should have core/types directory", () => {
      const typesPath = path.join(srcPath, "core", "types");
      expect(fs.existsSync(typesPath)).toBe(true);
    });
  });

  describe("Orders Module", () => {
    it("should have modules/orders directory", () => {
      const ordersPath = path.join(srcPath, "modules", "orders");
      expect(fs.existsSync(ordersPath)).toBe(true);
    });

    it("should have modules/orders/components directory", () => {
      const componentsPath = path.join(
        srcPath,
        "modules",
        "orders",
        "components"
      );
      expect(fs.existsSync(componentsPath)).toBe(true);
    });

    it("should have modules/orders/utils directory", () => {
      const utilsPath = path.join(srcPath, "modules", "orders", "utils");
      expect(fs.existsSync(utilsPath)).toBe(true);
    });

    it("should have modules/orders/schemas directory", () => {
      const schemasPath = path.join(srcPath, "modules", "orders", "schemas");
      expect(fs.existsSync(schemasPath)).toBe(true);
    });

    it("should have modules/orders/adapters directory", () => {
      const adaptersPath = path.join(srcPath, "modules", "orders", "adapters");
      expect(fs.existsSync(adaptersPath)).toBe(true);
    });

    it("should have modules/orders/services directory", () => {
      const servicesPath = path.join(srcPath, "modules", "orders", "services");
      expect(fs.existsSync(servicesPath)).toBe(true);
    });

    it("should have modules/orders/hooks directory", () => {
      const hooksPath = path.join(srcPath, "modules", "orders", "hooks");
      expect(fs.existsSync(hooksPath)).toBe(true);
    });

    it("should have modules/orders/context directory", () => {
      const contextPath = path.join(srcPath, "modules", "orders", "context");
      expect(fs.existsSync(contextPath)).toBe(true);
    });

    it("should have modules/orders/types directory", () => {
      const typesPath = path.join(srcPath, "modules", "orders", "types");
      expect(fs.existsSync(typesPath)).toBe(true);
    });
  });

  describe("Lib Directory", () => {
    it("should have lib directory", () => {
      const libPath = path.join(srcPath, "lib");
      expect(fs.existsSync(libPath)).toBe(true);
    });
  });

  describe("UI Components Directories", () => {
    const uiComponents = [
      "Button",
      "Table",
      "Modal",
      "Badge",
      "LoadingSpinner",
      "ErrorMessage",
    ];

    uiComponents.forEach((component) => {
      it(`should have core/components/ui/${component} directory`, () => {
        const componentPath = path.join(
          srcPath,
          "core",
          "components",
          "ui",
          component
        );
        expect(fs.existsSync(componentPath)).toBe(true);
      });
    });
  });

  describe("Layout Components Directories", () => {
    const layoutComponents = ["Header", "Layout"];

    layoutComponents.forEach((component) => {
      it(`should have core/components/layout/${component} directory`, () => {
        const componentPath = path.join(
          srcPath,
          "core",
          "components",
          "layout",
          component
        );
        expect(fs.existsSync(componentPath)).toBe(true);
      });
    });
  });

  describe("Orders Components Directories", () => {
    const ordersComponents = [
      "OrdersTable",
      "OrderCard",
      "PriorityManager",
      "OrderStatusBadge",
      "PriorityBadge",
      "OrderTime",
      "DishesList",
      "FilterSelect",
      "FilterInput",
      "FilterButton",
    ];

    ordersComponents.forEach((component) => {
      it(`should have modules/orders/components/${component} directory`, () => {
        const componentPath = path.join(
          srcPath,
          "modules",
          "orders",
          "components",
          component
        );
        expect(fs.existsSync(componentPath)).toBe(true);
      });
    });
  });
});
