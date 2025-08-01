import { sql } from "drizzle-orm";
import { pgTable, text, varchar, decimal, timestamp, integer } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const vendors = pgTable("vendors", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull().unique(),
  contactEmail: text("contact_email"),
  contactPhone: text("contact_phone"),
  website: text("website"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const categories = pgTable("categories", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull().unique(),
  description: text("description"),
  color: text("color").default("#3b82f6"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const licenses = pgTable("licenses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description"),
  vendorId: varchar("vendor_id").references(() => vendors.id).notNull(),
  categoryId: varchar("category_id").references(() => categories.id).notNull(),
  renewalDate: timestamp("renewal_date").notNull(),
  cost: decimal("cost", { precision: 12, scale: 2 }).notNull(),
  currency: text("currency").notNull().default("AED"),
  billingCycle: text("billing_cycle").default("yearly"), // monthly, yearly, one-time
  status: text("status").notNull().default("active"), // active, expired, expiring, cancelled
  department: text("department"),
  licenseKey: text("license_key"),
  maxUsers: integer("max_users"),
  currentUsers: integer("current_users").default(0),
  autoRenewal: text("auto_renewal").default("false"),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const vendorsRelations = relations(vendors, ({ many }) => ({
  licenses: many(licenses),
}));

export const categoriesRelations = relations(categories, ({ many }) => ({
  licenses: many(licenses),
}));

export const licensesRelations = relations(licenses, ({ one }) => ({
  vendor: one(vendors, {
    fields: [licenses.vendorId],
    references: [vendors.id],
  }),
  category: one(categories, {
    fields: [licenses.categoryId],
    references: [categories.id],
  }),
}));

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertVendorSchema = createInsertSchema(vendors).omit({
  id: true,
  createdAt: true,
});

export const insertCategorySchema = createInsertSchema(categories).omit({
  id: true,
  createdAt: true,
});

export const insertLicenseSchema = createInsertSchema(licenses).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertVendor = z.infer<typeof insertVendorSchema>;
export type Vendor = typeof vendors.$inferSelect;

export type InsertCategory = z.infer<typeof insertCategorySchema>;
export type Category = typeof categories.$inferSelect;

export type InsertLicense = z.infer<typeof insertLicenseSchema>;
export type License = typeof licenses.$inferSelect;

export type LicenseWithDetails = License & {
  vendor: Vendor;
  category: Category;
};
