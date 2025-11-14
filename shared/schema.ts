import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// User schema
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  role: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Client schema
export const clients = pgTable("clients", {
  id: varchar("id").primaryKey(),
  name: text("name").notNull(),
  type: text("type").notNull(),
  gstNumber: text("gst_number"),
  panNumber: text("pan_number"),
  status: text("status").notNull(),
});

export const insertClientSchema = createInsertSchema(clients).omit({ id: true });
export type InsertClient = z.infer<typeof insertClientSchema>;
export type Client = typeof clients.$inferSelect;

// Task schema
export const tasks = pgTable("tasks", {
  id: varchar("id").primaryKey(),
  title: text("title").notNull(),
  clientId: varchar("client_id").notNull(),
  module: text("module").notNull(),
  assignedTo: text("assigned_to").notNull(),
  dueDate: text("due_date").notNull(),
  status: text("status").notNull(),
  priority: text("priority"),
  description: text("description"),
});

export const insertTaskSchema = createInsertSchema(tasks).omit({ id: true });
export type InsertTask = z.infer<typeof insertTaskSchema>;
export type Task = typeof tasks.$inferSelect;

// Notice schema
export const notices = pgTable("notices", {
  id: varchar("id").primaryKey(),
  title: text("title").notNull(),
  clientId: varchar("client_id").notNull(),
  receivedDate: text("received_date").notNull(),
  dueDate: text("due_date").notNull(),
  assignedTo: text("assigned_to").notNull(),
  status: text("status").notNull(),
  type: text("type").notNull(),
});

export const insertNoticeSchema = createInsertSchema(notices).omit({ id: true });
export type InsertNotice = z.infer<typeof insertNoticeSchema>;
export type Notice = typeof notices.$inferSelect;

// Document schema
export const documents = pgTable("documents", {
  id: varchar("id").primaryKey(),
  name: text("name").notNull(),
  clientId: varchar("client_id").notNull(),
  type: text("type").notNull(),
  expiryDate: text("expiry_date"),
  uploadDate: text("upload_date").notNull(),
});

export const insertDocumentSchema = createInsertSchema(documents).omit({ id: true });
export type InsertDocument = z.infer<typeof insertDocumentSchema>;
export type Document = typeof documents.$inferSelect;

// Audit Workflow schema
export const auditWorkflows = pgTable("audit_workflows", {
  id: varchar("id").primaryKey(),
  clientId: varchar("client_id").notNull(),
  phase: text("phase").notNull(),
  status: text("status").notNull(),
  startDate: text("start_date").notNull(),
});

export const insertAuditWorkflowSchema = createInsertSchema(auditWorkflows).omit({ id: true });
export type InsertAuditWorkflow = z.infer<typeof insertAuditWorkflowSchema>;
export type AuditWorkflow = typeof auditWorkflows.$inferSelect;
