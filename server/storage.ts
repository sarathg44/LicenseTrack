import { type User, type InsertUser, type Vendor, type InsertVendor, type Category, type InsertCategory, type License, type InsertLicense, type LicenseWithDetails, vendors, categories, licenses } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Vendor methods
  getVendors(): Promise<Vendor[]>;
  getVendor(id: string): Promise<Vendor | undefined>;
  createVendor(vendor: InsertVendor): Promise<Vendor>;
  updateVendor(id: string, vendor: Partial<InsertVendor>): Promise<Vendor | undefined>;
  deleteVendor(id: string): Promise<boolean>;

  // Category methods
  getCategories(): Promise<Category[]>;
  getCategory(id: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;
  updateCategory(id: string, category: Partial<InsertCategory>): Promise<Category | undefined>;
  deleteCategory(id: string): Promise<boolean>;

  // License methods
  getLicenses(): Promise<LicenseWithDetails[]>;
  getLicense(id: string): Promise<LicenseWithDetails | undefined>;
  createLicense(license: InsertLicense): Promise<License>;
  updateLicense(id: string, license: Partial<InsertLicense>): Promise<License | undefined>;
  deleteLicense(id: string): Promise<boolean>;
  getLicensesByStatus(status: string): Promise<LicenseWithDetails[]>;
  getLicensesByVendor(vendorId: string): Promise<LicenseWithDetails[]>;
  getLicensesByCategory(categoryId: string): Promise<LicenseWithDetails[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private vendorsMap: Map<string, Vendor> = new Map();
  private categoriesMap: Map<string, Category> = new Map();
  private licensesMap: Map<string, License> = new Map();

  constructor() {
    this.initializeData();
  }

  private initializeData() {
    // Initialize categories
    const amcCategory: Category = {
      id: randomUUID(),
      name: "AMC Renewal",
      description: "Annual Maintenance Contract Renewals",
      color: "#3b82f6",
      createdAt: new Date(),
    };

    const subscriptionCategory: Category = {
      id: randomUUID(),
      name: "Subscription",
      description: "Software Subscriptions",
      color: "#8b5cf6",
      createdAt: new Date(),
    };

    const professionalCategory: Category = {
      id: randomUUID(),
      name: "Professional Services",
      description: "Professional Services and Licenses",
      color: "#f59e0b",
      createdAt: new Date(),
    };

    const securityCategory: Category = {
      id: randomUUID(),
      name: "Security",
      description: "Security Certificates and Tools",
      color: "#10b981",
      createdAt: new Date(),
    };

    this.categoriesMap.set(amcCategory.id, amcCategory);
    this.categoriesMap.set(subscriptionCategory.id, subscriptionCategory);
    this.categoriesMap.set(professionalCategory.id, professionalCategory);
    this.categoriesMap.set(securityCategory.id, securityCategory);

    // Initialize vendors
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
      { name: "Docfly", contactEmail: "support@docfly.com" },
    ];

    const vendorInstances: Vendor[] = vendorData.map(data => ({
      id: randomUUID(),
      name: data.name,
      contactEmail: data.contactEmail,
      contactPhone: null,
      website: null,
      createdAt: new Date(),
    }));

    vendorInstances.forEach(vendor => {
      this.vendorsMap.set(vendor.id, vendor);
    });

    // Helper function to find vendor by name
    const findVendorByName = (name: string) => 
      vendorInstances.find(v => v.name === name);

    // Helper function to find category by name
    const findCategoryByName = (name: string) => 
      Array.from(this.categoriesMap.values()).find(c => c.name === name);

    // Helper function to parse date
    const parseDate = (dateStr: string): Date => {
      if (dateStr === "NA" || !dateStr) {
        return new Date(Date.now() + 365 * 24 * 60 * 60 * 1000); // Default to 1 year from now
      }

      // Handle different date formats
      if (dateStr.includes("/")) {
        const parts = dateStr.split("/");
        if (parts.length === 3) {
          const day = parseInt(parts[0]);
          const month = parseInt(parts[1]) - 1; // Month is 0-indexed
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

      return new Date();
    };

    // Helper function to parse cost
    const parseCost = (costStr: string): { amount: string; currency: string } => {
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

    // Calculate status based on renewal date
    const calculateStatus = (renewalDate: Date): string => {
      const today = new Date();
      const daysUntilRenewal = Math.ceil((renewalDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
      
      if (daysUntilRenewal < 0) return "expired";
      if (daysUntilRenewal <= 90) return "expiring";
      return "active";
    };

    // Initialize licenses with real data
    const licenseData = [
      {
        title: "UAEMC Website AMC Renewal",
        vendor: "Planet Green",
        renewalDate: "13/06/2024",
        cost: "369,350",
        category: "AMC Renewal",
        description: "Website Maintenance",
      },
      {
        title: "Arab Electronic Media Committee Website AMC Renewal",
        vendor: "Planet Green", 
        renewalDate: "29/06/2034", // Note: This seems to be a typo in original data, should be 2024
        cost: "105,000",
        category: "AMC Renewal",
        description: "Website Maintenance",
      },
      {
        title: "Aamen Website/App AMC Renewal",
        vendor: "ITMAX",
        renewalDate: "14/10/2024",
        cost: "287,158",
        category: "AMC Renewal",
        description: "Website/App Maintenance",
      },
      {
        title: "UAEMC Staff Attendance Website/APP AMC Renewal",
        vendor: "Smart AI",
        renewalDate: "01/05/2024",
        cost: "29,650",
        category: "AMC Renewal",
        description: "Staff Attendance System",
      },
      {
        title: "Strategy & Project Application AMC Renewal",
        vendor: "Blackstone",
        renewalDate: "16/09/2024",
        cost: "370,000",
        category: "Professional Services",
        description: "Professional Services (30 Man-Days)",
      },
      {
        title: "Correspondence System AMC Renewal",
        vendor: "Intalio",
        renewalDate: "02/12/2024",
        cost: "727,500",
        category: "AMC Renewal",
        description: "Correspondence System Maintenance",
      },
      {
        title: "Email Signature Subscription Renewal",
        vendor: "Codetwo",
        renewalDate: "6th January 2025",
        cost: "2,272.59 USD",
        category: "Subscription",
        description: "Email Tools",
      },
      {
        title: "FortiGate Firewall License Renewal",
        vendor: "Digital World",
        renewalDate: "17th December 2025",
        cost: "NA",
        category: "Security",
        description: "Firewall License",
      },
      {
        title: "Intranet Portal AMC Renewal",
        vendor: "ITMAX",
        renewalDate: "09/12/2024",
        cost: "365,000",
        category: "AMC Renewal",
        description: "Intranet Portal Maintenance",
      },
      {
        title: "IP Telephony AMC Renewal",
        vendor: "CNS",
        renewalDate: "27th November 2025",
        cost: "37,600",
        category: "AMC Renewal",
        description: "IP Telephony System",
      },
      {
        title: "UAEMC SSL Certificate Renewal",
        vendor: "Digicert",
        renewalDate: "27th June 2027",
        cost: "2,422.48 USD",
        category: "Security",
        description: "SSL Certificate",
      },
      {
        title: "Figma Subscription Renewal",
        vendor: "Figma",
        renewalDate: "4th Feb 2025",
        cost: "USD 35 monthly",
        category: "Subscription",
        description: "Design Tool",
        billingCycle: "monthly",
      },
      {
        title: "Adobe Subscription Renewal",
        vendor: "Adobe",
        renewalDate: "30th June 2025",
        cost: "5,188.42 USD",
        category: "Subscription",
        description: "Creative Suite",
      },
      {
        title: "Shutterstock Subscription Renewal",
        vendor: "Shutterstock",
        renewalDate: "NA",
        cost: "NA",
        category: "Subscription",
        description: "Stock Photos",
      },
      {
        title: "Freepik Subscription Renewal",
        vendor: "Freepik",
        renewalDate: "NA",
        cost: "NA",
        category: "Subscription",
        description: "Design Resources",
      },
      {
        title: "Envato Subscription Renewal",
        vendor: "Envato",
        renewalDate: "NA",
        cost: "NA",
        category: "Subscription",
        description: "Digital Assets",
      },
      {
        title: "Linktree Subscription Renewal",
        vendor: "Linktree",
        renewalDate: "NA",
        cost: "NA",
        category: "Subscription",
        description: "Link Management",
      },
      {
        title: "Canva Subscription Renewal",
        vendor: "Canva",
        renewalDate: "5th December 2025",
        cost: "AED1,100",
        category: "Subscription",
        description: "Design Platform",
      },
      {
        title: "Docfly Subscription Renewal",
        vendor: "Docfly",
        renewalDate: "22 January 2026",
        cost: "AED 13.99 monthly",
        category: "Subscription",
        description: "Document Management",
        billingCycle: "monthly",
      },
    ];

    licenseData.forEach(data => {
      const vendor = findVendorByName(data.vendor);
      const category = findCategoryByName(data.category);
      const renewalDate = parseDate(data.renewalDate);
      const { amount, currency } = parseCost(data.cost);
      const status = calculateStatus(renewalDate);

      if (vendor && category) {
        const license: License = {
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
          createdAt: new Date(),
          updatedAt: new Date(),
        };

        this.licensesMap.set(license.id, license);
      }
    });
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Vendor methods
  async getVendors(): Promise<Vendor[]> {
    return Array.from(this.vendorsMap.values());
  }

  async getVendor(id: string): Promise<Vendor | undefined> {
    return this.vendorsMap.get(id);
  }

  async createVendor(vendor: InsertVendor): Promise<Vendor> {
    const id = randomUUID();
    const newVendor: Vendor = {
      ...vendor,
      id,
      createdAt: new Date(),
    };
    this.vendorsMap.set(id, newVendor);
    return newVendor;
  }

  async updateVendor(id: string, vendor: Partial<InsertVendor>): Promise<Vendor | undefined> {
    const existing = this.vendorsMap.get(id);
    if (!existing) return undefined;

    const updated = { ...existing, ...vendor };
    this.vendorsMap.set(id, updated);
    return updated;
  }

  async deleteVendor(id: string): Promise<boolean> {
    return this.vendorsMap.delete(id);
  }

  // Category methods
  async getCategories(): Promise<Category[]> {
    return Array.from(this.categoriesMap.values());
  }

  async getCategory(id: string): Promise<Category | undefined> {
    return this.categoriesMap.get(id);
  }

  async createCategory(category: InsertCategory): Promise<Category> {
    const id = randomUUID();
    const newCategory: Category = {
      ...category,
      id,
      createdAt: new Date(),
    };
    this.categoriesMap.set(id, newCategory);
    return newCategory;
  }

  async updateCategory(id: string, category: Partial<InsertCategory>): Promise<Category | undefined> {
    const existing = this.categoriesMap.get(id);
    if (!existing) return undefined;

    const updated = { ...existing, ...category };
    this.categoriesMap.set(id, updated);
    return updated;
  }

  async deleteCategory(id: string): Promise<boolean> {
    return this.categoriesMap.delete(id);
  }

  // License methods
  async getLicenses(): Promise<LicenseWithDetails[]> {
    return Array.from(this.licensesMap.values()).map(license => ({
      ...license,
      vendor: this.vendorsMap.get(license.vendorId)!,
      category: this.categoriesMap.get(license.categoryId)!,
    }));
  }

  async getLicense(id: string): Promise<LicenseWithDetails | undefined> {
    const license = this.licensesMap.get(id);
    if (!license) return undefined;

    return {
      ...license,
      vendor: this.vendorsMap.get(license.vendorId)!,
      category: this.categoriesMap.get(license.categoryId)!,
    };
  }

  async createLicense(license: InsertLicense): Promise<License> {
    const id = randomUUID();
    const newLicense: License = {
      ...license,
      id,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.licensesMap.set(id, newLicense);
    return newLicense;
  }

  async updateLicense(id: string, license: Partial<InsertLicense>): Promise<License | undefined> {
    const existing = this.licensesMap.get(id);
    if (!existing) return undefined;

    const updated = { ...existing, ...license, updatedAt: new Date() };
    this.licensesMap.set(id, updated);
    return updated;
  }

  async deleteLicense(id: string): Promise<boolean> {
    return this.licensesMap.delete(id);
  }

  async getLicensesByStatus(status: string): Promise<LicenseWithDetails[]> {
    const licenses = await this.getLicenses();
    return licenses.filter(license => license.status === status);
  }

  async getLicensesByVendor(vendorId: string): Promise<LicenseWithDetails[]> {
    const licenses = await this.getLicenses();
    return licenses.filter(license => license.vendorId === vendorId);
  }

  async getLicensesByCategory(categoryId: string): Promise<LicenseWithDetails[]> {
    const licenses = await this.getLicenses();
    return licenses.filter(license => license.categoryId === categoryId);
  }
}

export const storage = new MemStorage();
