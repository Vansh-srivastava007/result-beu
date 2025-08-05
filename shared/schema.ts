import { sql } from "drizzle-orm";
import { pgTable, text, varchar, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const students = pgTable("students", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  registrationNumber: text("registration_number").notNull().unique(),
  name: text("name").notNull(),
  course: text("course").notNull().default("B.Tech"),
  semester: text("semester").notNull(),
  college: text("college").notNull(),
  resultsAvailable: boolean("results_available").notNull().default(false),
  resultStatus: text("result_status").notNull().default("pending"), // pending, available, hold, missing_assessment
});

export const insertStudentSchema = createInsertSchema(students).pick({
  registrationNumber: true,
  name: true,
  course: true,
  semester: true,
  college: true,
  resultsAvailable: true,
  resultStatus: true,
});

export const resultLookupSchema = z.object({
  registrationNumber: z.string().min(1, "Registration number is required").trim(),
});

export type InsertStudent = z.infer<typeof insertStudentSchema>;
export type Student = typeof students.$inferSelect;
export type ResultLookup = z.infer<typeof resultLookupSchema>;
