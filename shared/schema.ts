import { pgTable, text, serial, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === TABLE DEFINITIONS ===
export const books = pgTable("books", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  author: text("author").notNull(),
  category: text("category").notNull(),
  quantity: integer("quantity").notNull().default(0),
  description: text("description").notNull(),
  coverUrl: text("cover_url"), // URL to the uploaded image
});

// === BASE SCHEMAS ===
export const insertBookSchema = createInsertSchema(books).omit({ id: true });

// === EXPLICIT API CONTRACT TYPES ===
export type Book = typeof books.$inferSelect;
export type InsertBook = z.infer<typeof insertBookSchema>;

// Request types
export type CreateBookRequest = InsertBook;
export type UpdateBookRequest = Partial<InsertBook>;

// Response types
export type BookResponse = Book;
export type BooksListResponse = Book[];

// Query types
export interface BooksQueryParams {
  search?: string; // Search by title, author, or category
}
