// server/index.ts
import express2 from "express";

// server/routes.ts
import { createServer } from "http";

// server/storage.ts
import { randomUUID } from "crypto";
var MemStorage = class {
  constructor() {
    this.users = /* @__PURE__ */ new Map();
    this.vendorsMap = /* @__PURE__ */ new Map();
    this.categoriesMap = /* @__PURE__ */ new Map();
    this.licensesMap = /* @__PURE__ */ new Map();
    this.initializeData();
  }
  initializeData() {
    const amcCategory = {
      id: randomUUID(),
      name: "AMC Renewal",
      description: "Annual Maintenance Contract Renewals",
      color: "#3b82f6",
      createdAt: /* @__PURE__ */ new Date()
    };
    const subscriptionCategory = {
      id: randomUUID(),
      name: "Subscription",
      description: "Software Subscriptions",
      color: "#8b5cf6",
      createdAt: /* @__PURE__ */ new Date()
    };
    const professionalCategory = {
      id: randomUUID(),
      name: "Professional Services",
      description: "Professional Services and Licenses",
      color: "#f59e0b",
      createdAt: /* @__PURE__ */ new Date()
    };
    const securityCategory = {
      id: randomUUID(),
      name: "Security",
      description: "Security Certificates and Tools",
      color: "#10b981",
      createdAt: /* @__PURE__ */ new Date()
    };
    this.categoriesMap.set(amcCategory.id, amcCategory);
    this.categoriesMap.set(subscriptionCategory.id, subscriptionCategory);
    this.categoriesMap.set(professionalCategory.id, professionalCategory);
    this.categoriesMap.set(securityCategory.id, securityCategory);
    const vendorData = [
      { name: "Planet Green", contactEmail: "contact@planetgreen.com" },
      { name: "ITMAX", contactEmail: "support@itmax.com" },
      { name: "Smart AI", contactEmail: "info@smartai.com" },
      { name: "Blackstone", contactEmail: "services@blackstone.com" },
      { name: "Intalio", contactEmail: "support@intalio.com" },
      { name: "Codetwo", contactEmail: "sales@codetwo.com" },
      { name: "Digital World", contactEmail: "info@digitalworld.com" },
      { name: "CNS", contactEmail: "support@cns.com" },
      { name: "Digicert", contactEmail: "sales@digicert.com" },
      { name: "Figma", contactEmail: "support@figma.com" },
      { name: "Adobe", contactEmail: "enterprise@adobe.com" },
      { name: "Shutterstock", contactEmail: "enterprise@shutterstock.com" },
      { name: "Freepik", contactEmail: "business@freepik.com" },
      { name: "Envato", contactEmail: "support@envato.com" },
      { name: "Linktree", contactEmail: "support@linktree.com" },
      { name: "Canva", contactEmail: "business@canva.com" },
      { name: "Docfly", contactEmail: "support@docfly.com" }
    ];
    const vendorInstances = vendorData.map((data) => ({
      id: randomUUID(),
      name: data.name,
      contactEmail: data.contactEmail,
      contactPhone: null,
      website: null,
      createdAt: /* @__PURE__ */ new Date()
    }));
    vendorInstances.forEach((vendor) => {
      this.vendorsMap.set(vendor.id, vendor);
    });
    const findVendorByName = (name) => vendorInstances.find((v) => v.name === name);
    const findCategoryByName = (name) => Array.from(this.categoriesMap.values()).find((c) => c.name === name);
    const parseDate = (dateStr) => {
      if (dateStr === "NA" || !dateStr) {
        return new Date(Date.now() + 365 * 24 * 60 * 60 * 1e3);
      }
      if (dateStr.includes("/")) {
        const parts = dateStr.split("/");
        if (parts.length === 3) {
          const day = parseInt(parts[0]);
          const month = parseInt(parts[1]) - 1;
          const year = parseInt(parts[2]);
          return new Date(year, month, day);
        }
      }
      if (dateStr.includes("January")) return new Date(2025, 0, 6);
      if (dateStr.includes("December") && dateStr.includes("2025")) return new Date(2025, 11, 17);
      if (dateStr.includes("November") && dateStr.includes("2025")) return new Date(2025, 10, 27);
      if (dateStr.includes("June") && dateStr.includes("2027")) return new Date(2027, 5, 27);
      if (dateStr.includes("Feb") && dateStr.includes("2025")) return new Date(2025, 1, 4);
      if (dateStr.includes("December") && dateStr.includes("2024")) return new Date(2024, 11, 5);
      if (dateStr.includes("22 January 2026")) return new Date(2026, 0, 22);
      return /* @__PURE__ */ new Date();
    };
    const parseCost = (costStr) => {
      if (!costStr || costStr === "NA") {
        return { amount: "0", currency: "AED" };
      }
      const usdMatch = costStr.match(/(\d+(?:,\d+)*(?:\.\d+)?)\s*USD/);
      if (usdMatch) {
        return { amount: usdMatch[1].replace(/,/g, ""), currency: "USD" };
      }
      const aedMatch = costStr.match(/AED\s*(\d+(?:,\d+)*(?:\.\d+)?)/);
      if (aedMatch) {
        return { amount: aedMatch[1].replace(/,/g, ""), currency: "AED" };
      }
      const plainNumberMatch = costStr.match(/(\d+(?:,\d+)*(?:\.\d+)?)/);
      if (plainNumberMatch) {
        return { amount: plainNumberMatch[1].replace(/,/g, ""), currency: "AED" };
      }
      return { amount: "0", currency: "AED" };
    };
    const calculateStatus = (renewalDate) => {
      const today = /* @__PURE__ */ new Date();
      const daysUntilRenewal = Math.ceil((renewalDate.getTime() - today.getTime()) / (1e3 * 60 * 60 * 24));
      if (daysUntilRenewal < 0) return "expired";
      if (daysUntilRenewal <= 90) return "expiring";
      return "active";
    };
    const licenseData = [
      {
        title: "UAEMC Website AMC Renewal",
        vendor: "Planet Green",
        renewalDate: "13/06/2024",
        cost: "369,350",
        category: "AMC Renewal",
        description: "Website Maintenance"
      },
      {
        title: "Arab Electronic Media Committee Website AMC Renewal",
        vendor: "Planet Green",
        renewalDate: "29/06/2034",
        // Note: This seems to be a typo in original data, should be 2024
        cost: "105,000",
        category: "AMC Renewal",
        description: "Website Maintenance"
      },
      {
        title: "Aamen Website/App AMC Renewal",
        vendor: "ITMAX",
        renewalDate: "14/10/2024",
        cost: "287,158",
        category: "AMC Renewal",
        description: "Website/App Maintenance"
      },
      {
        title: "UAEMC Staff Attendance Website/APP AMC Renewal",
        vendor: "Smart AI",
        renewalDate: "01/05/2024",
        cost: "29,650",
        category: "AMC Renewal",
        description: "Staff Attendance System"
      },
      {
        title: "Strategy & Project Application AMC Renewal",
        vendor: "Blackstone",
        renewalDate: "16/09/2024",
        cost: "370,000",
        category: "Professional Services",
        description: "Professional Services (30 Man-Days)"
      },
      {
        title: "Correspondence System AMC Renewal",
        vendor: "Intalio",
        renewalDate: "02/12/2024",
        cost: "727,500",
        category: "AMC Renewal",
        description: "Correspondence System Maintenance"
      },
      {
        title: "Email Signature Subscription Renewal",
        vendor: "Codetwo",
        renewalDate: "6th January 2025",
        cost: "2,272.59 USD",
        category: "Subscription",
        description: "Email Tools"
      },
      {
        title: "FortiGate Firewall License Renewal",
        vendor: "Digital World",
        renewalDate: "17th December 2025",
        cost: "NA",
        category: "Security",
        description: "Firewall License"
      },
      {
        title: "Intranet Portal AMC Renewal",
        vendor: "ITMAX",
        renewalDate: "09/12/2024",
        cost: "365,000",
        category: "AMC Renewal",
        description: "Intranet Portal Maintenance"
      },
      {
        title: "IP Telephony AMC Renewal",
        vendor: "CNS",
        renewalDate: "27th November 2025",
        cost: "37,600",
        category: "AMC Renewal",
        description: "IP Telephony System"
      },
      {
        title: "UAEMC SSL Certificate Renewal",
        vendor: "Digicert",
        renewalDate: "27th June 2027",
        cost: "2,422.48 USD",
        category: "Security",
        description: "SSL Certificate"
      },
      {
        title: "Figma Subscription Renewal",
        vendor: "Figma",
        renewalDate: "4th Feb 2025",
        cost: "USD 35 monthly",
        category: "Subscription",
        description: "Design Tool",
        billingCycle: "monthly"
      },
      {
        title: "Adobe Subscription Renewal",
        vendor: "Adobe",
        renewalDate: "30th June 2025",
        cost: "5,188.42 USD",
        category: "Subscription",
        description: "Creative Suite"
      },
      {
        title: "Shutterstock Subscription Renewal",
        vendor: "Shutterstock",
        renewalDate: "NA",
        cost: "NA",
        category: "Subscription",
        description: "Stock Photos"
      },
      {
        title: "Freepik Subscription Renewal",
        vendor: "Freepik",
        renewalDate: "NA",
        cost: "NA",
        category: "Subscription",
        description: "Design Resources"
      },
      {
        title: "Envato Subscription Renewal",
        vendor: "Envato",
        renewalDate: "NA",
        cost: "NA",
        category: "Subscription",
        description: "Digital Assets"
      },
      {
        title: "Linktree Subscription Renewal",
        vendor: "Linktree",
        renewalDate: "NA",
        cost: "NA",
        category: "Subscription",
        description: "Link Management"
      },
      {
        title: "Canva Subscription Renewal",
        vendor: "Canva",
        renewalDate: "5th December 2025",
        cost: "AED1,100",
        category: "Subscription",
        description: "Design Platform"
      },
      {
        title: "Docfly Subscription Renewal",
        vendor: "Docfly",
        renewalDate: "22 January 2026",
        cost: "AED 13.99 monthly",
        category: "Subscription",
        description: "Document Management",
        billingCycle: "monthly"
      }
    ];
    licenseData.forEach((data) => {
      const vendor = findVendorByName(data.vendor);
      const category = findCategoryByName(data.category);
      const renewalDate = parseDate(data.renewalDate);
      const { amount, currency } = parseCost(data.cost);
      const status = calculateStatus(renewalDate);
      if (vendor && category) {
        const license = {
          id: randomUUID(),
          title: data.title,
          description: data.description,
          vendorId: vendor.id,
          categoryId: category.id,
          renewalDate,
          cost: amount,
          currency,
          billingCycle: data.billingCycle || "yearly",
          status,
          department: null,
          licenseKey: null,
          maxUsers: null,
          currentUsers: 0,
          autoRenewal: "false",
          notes: null,
          createdAt: /* @__PURE__ */ new Date(),
          updatedAt: /* @__PURE__ */ new Date()
        };
        this.licensesMap.set(license.id, license);
      }
    });
  }
  // User methods
  async getUser(id) {
    return this.users.get(id);
  }
  async getUserByUsername(username) {
    return Array.from(this.users.values()).find(
      (user) => user.username === username
    );
  }
  async createUser(insertUser) {
    const id = randomUUID();
    const user = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }
  // Vendor methods
  async getVendors() {
    return Array.from(this.vendorsMap.values());
  }
  async getVendor(id) {
    return this.vendorsMap.get(id);
  }
  async createVendor(vendor) {
    const id = randomUUID();
    const newVendor = {
      ...vendor,
      id,
      createdAt: /* @__PURE__ */ new Date()
    };
    this.vendorsMap.set(id, newVendor);
    return newVendor;
  }
  async updateVendor(id, vendor) {
    const existing = this.vendorsMap.get(id);
    if (!existing) return void 0;
    const updated = { ...existing, ...vendor };
    this.vendorsMap.set(id, updated);
    return updated;
  }
  async deleteVendor(id) {
    return this.vendorsMap.delete(id);
  }
  // Category methods
  async getCategories() {
    return Array.from(this.categoriesMap.values());
  }
  async getCategory(id) {
    return this.categoriesMap.get(id);
  }
  async createCategory(category) {
    const id = randomUUID();
    const newCategory = {
      ...category,
      id,
      createdAt: /* @__PURE__ */ new Date()
    };
    this.categoriesMap.set(id, newCategory);
    return newCategory;
  }
  async updateCategory(id, category) {
    const existing = this.categoriesMap.get(id);
    if (!existing) return void 0;
    const updated = { ...existing, ...category };
    this.categoriesMap.set(id, updated);
    return updated;
  }
  async deleteCategory(id) {
    return this.categoriesMap.delete(id);
  }
  // License methods
  async getLicenses() {
    return Array.from(this.licensesMap.values()).map((license) => ({
      ...license,
      vendor: this.vendorsMap.get(license.vendorId),
      category: this.categoriesMap.get(license.categoryId)
    }));
  }
  async getLicense(id) {
    const license = this.licensesMap.get(id);
    if (!license) return void 0;
    return {
      ...license,
      vendor: this.vendorsMap.get(license.vendorId),
      category: this.categoriesMap.get(license.categoryId)
    };
  }
  async createLicense(license) {
    const id = randomUUID();
    const newLicense = {
      ...license,
      id,
      createdAt: /* @__PURE__ */ new Date(),
      updatedAt: /* @__PURE__ */ new Date()
    };
    this.licensesMap.set(id, newLicense);
    return newLicense;
  }
  async updateLicense(id, license) {
    const existing = this.licensesMap.get(id);
    if (!existing) return void 0;
    const updated = { ...existing, ...license, updatedAt: /* @__PURE__ */ new Date() };
    this.licensesMap.set(id, updated);
    return updated;
  }
  async deleteLicense(id) {
    return this.licensesMap.delete(id);
  }
  async getLicensesByStatus(status) {
    const licenses = await this.getLicenses();
    return licenses.filter((license) => license.status === status);
  }
  async getLicensesByVendor(vendorId) {
    const licenses = await this.getLicenses();
    return licenses.filter((license) => license.vendorId === vendorId);
  }
  async getLicensesByCategory(categoryId) {
    const licenses = await this.getLicenses();
    return licenses.filter((license) => license.categoryId === categoryId);
  }
};
var storage = new MemStorage();

// server/routes.ts
import { insertVendorSchema, insertCategorySchema, insertLicenseSchema } from "@shared/schema";
import { z } from "zod";
async function registerRoutes(app2) {
  app2.get("/api/vendors", async (req, res) => {
    try {
      const vendors = await storage.getVendors();
      res.json(vendors);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch vendors" });
    }
  });
  app2.get("/api/vendors/:id", async (req, res) => {
    try {
      const vendor = await storage.getVendor(req.params.id);
      if (!vendor) {
        return res.status(404).json({ message: "Vendor not found" });
      }
      res.json(vendor);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch vendor" });
    }
  });
  app2.post("/api/vendors", async (req, res) => {
    try {
      const vendorData = insertVendorSchema.parse(req.body);
      const vendor = await storage.createVendor(vendorData);
      res.status(201).json(vendor);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid vendor data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create vendor" });
    }
  });
  app2.put("/api/vendors/:id", async (req, res) => {
    try {
      const updateData = insertVendorSchema.partial().parse(req.body);
      const vendor = await storage.updateVendor(req.params.id, updateData);
      if (!vendor) {
        return res.status(404).json({ message: "Vendor not found" });
      }
      res.json(vendor);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid vendor data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update vendor" });
    }
  });
  app2.delete("/api/vendors/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteVendor(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Vendor not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete vendor" });
    }
  });
  app2.get("/api/categories", async (req, res) => {
    try {
      const categories = await storage.getCategories();
      res.json(categories);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch categories" });
    }
  });
  app2.get("/api/categories/:id", async (req, res) => {
    try {
      const category = await storage.getCategory(req.params.id);
      if (!category) {
        return res.status(404).json({ message: "Category not found" });
      }
      res.json(category);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch category" });
    }
  });
  app2.post("/api/categories", async (req, res) => {
    try {
      const categoryData = insertCategorySchema.parse(req.body);
      const category = await storage.createCategory(categoryData);
      res.status(201).json(category);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid category data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create category" });
    }
  });
  app2.put("/api/categories/:id", async (req, res) => {
    try {
      const updateData = insertCategorySchema.partial().parse(req.body);
      const category = await storage.updateCategory(req.params.id, updateData);
      if (!category) {
        return res.status(404).json({ message: "Category not found" });
      }
      res.json(category);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid category data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update category" });
    }
  });
  app2.delete("/api/categories/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteCategory(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Category not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete category" });
    }
  });
  app2.get("/api/licenses", async (req, res) => {
    try {
      const { status, vendor, category } = req.query;
      let licenses = await storage.getLicenses();
      if (status && typeof status === "string") {
        licenses = licenses.filter((license) => license.status === status);
      }
      if (vendor && typeof vendor === "string") {
        licenses = licenses.filter((license) => license.vendorId === vendor);
      }
      if (category && typeof category === "string") {
        licenses = licenses.filter((license) => license.categoryId === category);
      }
      res.json(licenses);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch licenses" });
    }
  });
  app2.get("/api/licenses/:id", async (req, res) => {
    try {
      const license = await storage.getLicense(req.params.id);
      if (!license) {
        return res.status(404).json({ message: "License not found" });
      }
      res.json(license);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch license" });
    }
  });
  app2.post("/api/licenses", async (req, res) => {
    try {
      const licenseData = insertLicenseSchema.parse(req.body);
      const license = await storage.createLicense(licenseData);
      res.status(201).json(license);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid license data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create license" });
    }
  });
  app2.put("/api/licenses/:id", async (req, res) => {
    try {
      const updateData = insertLicenseSchema.partial().parse(req.body);
      const license = await storage.updateLicense(req.params.id, updateData);
      if (!license) {
        return res.status(404).json({ message: "License not found" });
      }
      res.json(license);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid license data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update license" });
    }
  });
  app2.delete("/api/licenses/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteLicense(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "License not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete license" });
    }
  });
  app2.get("/api/dashboard/stats", async (req, res) => {
    try {
      const licenses = await storage.getLicenses();
      const today = /* @__PURE__ */ new Date();
      const totalLicenses = licenses.length;
      const expiringSoon = licenses.filter((license) => {
        const renewalDate = new Date(license.renewalDate);
        const daysUntilRenewal = Math.ceil((renewalDate.getTime() - today.getTime()) / (1e3 * 60 * 60 * 24));
        return daysUntilRenewal > 0 && daysUntilRenewal <= 90;
      }).length;
      const expired = licenses.filter((license) => license.status === "expired").length;
      const totalYearlyCostAED = licenses.filter((license) => license.currency === "AED").reduce((sum, license) => sum + parseFloat(license.cost), 0);
      const totalYearlyCostUSD = licenses.filter((license) => license.currency === "USD").reduce((sum, license) => sum + parseFloat(license.cost), 0);
      const usdToAedRate = 3.67;
      const totalYearlyCostAEDEquivalent = totalYearlyCostAED + totalYearlyCostUSD * usdToAedRate;
      const monthlyCost = Math.round(totalYearlyCostAEDEquivalent / 12);
      res.json({
        totalLicenses,
        expiringSoon,
        expired,
        monthlyCost
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch dashboard stats" });
    }
  });
  const httpServer = createServer(app2);
  return httpServer;
}

// server/vite.ts
import express from "express";
import fs from "fs";
import path2 from "path";
import { createServer as createViteServer, createLogger } from "vite";

// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
var vite_config_default = defineConfig({
  plugins: [
    react(),
    runtimeErrorOverlay(),
    ...process.env.NODE_ENV !== "production" && process.env.REPL_ID !== void 0 ? [
      await import("@replit/vite-plugin-cartographer").then(
        (m) => m.cartographer()
      )
    ] : []
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets")
    }
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"]
    }
  }
});

// server/vite.ts
import { nanoid } from "nanoid";
var viteLogger = createLogger();
function log(message, source = "express") {
  const formattedTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}
async function setupVite(app2, server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true
  };
  const vite = await createViteServer({
    ...vite_config_default,
    configFile: false,
    customLogger: {
      ...viteLogger,
      error: (msg, options) => {
        viteLogger.error(msg, options);
        process.exit(1);
      }
    },
    server: serverOptions,
    appType: "custom"
  });
  app2.use(vite.middlewares);
  app2.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    try {
      const clientTemplate = path2.resolve(
        import.meta.dirname,
        "..",
        "client",
        "index.html"
      );
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e);
      next(e);
    }
  });
}
function serveStatic(app2) {
  const distPath = path2.resolve(import.meta.dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }
  app2.use(express.static(distPath));
  app2.use("*", (_req, res) => {
    res.sendFile(path2.resolve(distPath, "index.html"));
  });
}

// server/index.ts
var app = express2();
app.use(express2.json());
app.use(express2.urlencoded({ extended: false }));
app.use((req, res, next) => {
  const start = Date.now();
  const path3 = req.path;
  let capturedJsonResponse = void 0;
  const originalResJson = res.json;
  res.json = function(bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path3.startsWith("/api")) {
      let logLine = `${req.method} ${path3} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }
      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "\u2026";
      }
      log(logLine);
    }
  });
  next();
});
(async () => {
  const server = await registerRoutes(app);
  app.use((err, _req, res, _next) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
    throw err;
  });
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }
  const port = parseInt(process.env.PORT || process.env.IISNODE_HTTP_PORT || "5000", 10);
  if (process.env.NODE_ENV === "production" && process.env.IISNODE_HTTP_PORT) {
    server.listen(port, () => {
      log(`serving on port ${port}`);
    });
  } else {
    server.listen({
      port,
      host: "0.0.0.0",
      reusePort: true
    }, () => {
      log(`serving on port ${port}`);
    });
  }
})();
