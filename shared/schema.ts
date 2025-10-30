import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean, decimal } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  name: text("name").notNull(),
  role: text("role").notNull().default("member"),
  phoneNumber: text("phone_number"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const contributions = pgTable("contributions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  frequency: text("frequency").notNull(),
  paymentMethod: text("payment_method").notNull(),
  status: text("status").notNull().default("pending"),
  transactionRef: text("transaction_ref"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const profits = pgTable("profits", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  totalAmount: decimal("total_amount", { precision: 10, scale: 2 }).notNull(),
  distributedAmount: decimal("distributed_amount", { precision: 10, scale: 2 }).notNull(),
  reinvestedAmount: decimal("reinvested_amount", { precision: 10, scale: 2 }).notNull(),
  source: text("source").notNull(),
  period: text("period"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const profitDistributions = pgTable("profit_distributions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  profitId: varchar("profit_id").notNull().references(() => profits.id),
  userId: varchar("user_id").notNull().references(() => users.id),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  percentage: decimal("percentage", { precision: 5, scale: 2 }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const constitutions = pgTable("constitutions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  version: integer("version").notNull(),
  content: text("content").notNull(),
  fileUrl: text("file_url"),
  createdBy: varchar("created_by").notNull().references(() => users.id),
  isActive: boolean("is_active").notNull().default(true),
  requiresAgreement: boolean("requires_agreement").notNull().default(false),
  agreementDeadline: timestamp("agreement_deadline"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const constitutionAgreements = pgTable("constitution_agreements", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  constitutionId: varchar("constitution_id").notNull().references(() => constitutions.id),
  userId: varchar("user_id").notNull().references(() => users.id),
  agreed: boolean("agreed").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const messages = pgTable("messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  content: text("content").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const files = pgTable("files", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  filename: text("filename").notNull(),
  category: text("category").notNull(),
  fileSize: text("file_size").notNull(),
  fileUrl: text("file_url").notNull(),
  uploadedBy: varchar("uploaded_by").notNull().references(() => users.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const approvals = pgTable("approvals", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  requesterId: varchar("requester_id").notNull().references(() => users.id),
  actionType: text("action_type").notNull(),
  description: text("description").notNull(),
  amount: decimal("amount", { precision: 10, scale: 2 }),
  status: text("status").notNull().default("pending"),
  requiredApprovals: integer("required_approvals").notNull().default(3),
  currentApprovals: integer("current_approvals").notNull().default(0),
  approverIds: text("approver_ids").array().default(sql`ARRAY[]::text[]`),
  metadata: text("metadata"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const settings = pgTable("settings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  key: text("key").notNull().unique(),
  value: text("value").notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).omit({ id: true, createdAt: true });
export const insertContributionSchema = createInsertSchema(contributions).omit({ id: true, createdAt: true, status: true });
export const insertProfitSchema = createInsertSchema(profits).omit({ id: true, createdAt: true });
export const insertProfitDistributionSchema = createInsertSchema(profitDistributions).omit({ id: true, createdAt: true });
export const insertConstitutionSchema = createInsertSchema(constitutions).omit({ id: true, createdAt: true, isActive: true });
export const insertConstitutionAgreementSchema = createInsertSchema(constitutionAgreements).omit({ id: true, createdAt: true });
export const insertMessageSchema = createInsertSchema(messages).omit({ id: true, createdAt: true });
export const insertFileSchema = createInsertSchema(files).omit({ id: true, createdAt: true });
export const insertApprovalSchema = createInsertSchema(approvals).omit({ id: true, createdAt: true, status: true, currentApprovals: true, approverIds: true });

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertContribution = z.infer<typeof insertContributionSchema>;
export type Contribution = typeof contributions.$inferSelect;
export type InsertProfit = z.infer<typeof insertProfitSchema>;
export type Profit = typeof profits.$inferSelect;
export type InsertProfitDistribution = z.infer<typeof insertProfitDistributionSchema>;
export type ProfitDistribution = typeof profitDistributions.$inferSelect;
export type InsertConstitution = z.infer<typeof insertConstitutionSchema>;
export type Constitution = typeof constitutions.$inferSelect;
export type InsertConstitutionAgreement = z.infer<typeof insertConstitutionAgreementSchema>;
export type ConstitutionAgreement = typeof constitutionAgreements.$inferSelect;
export type InsertMessage = z.infer<typeof insertMessageSchema>;
export type Message = typeof messages.$inferSelect;
export type InsertFile = z.infer<typeof insertFileSchema>;
export type File = typeof files.$inferSelect;
export type InsertApproval = z.infer<typeof insertApprovalSchema>;
export type Approval = typeof approvals.$inferSelect;
