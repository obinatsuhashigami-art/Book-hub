import { db } from "./db";
import {
  books,
  type InsertBook,
  type UpdateBookRequest,
  type Book
} from "@shared/schema";
import { eq, ilike, or } from "drizzle-orm";

export interface IStorage {
  getBooks(search?: string): Promise<Book[]>;
  getBook(id: number): Promise<Book | undefined>;
  createBook(book: InsertBook): Promise<Book>;
  updateBook(id: number, updates: UpdateBookRequest): Promise<Book | undefined>;
  deleteBook(id: number): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  async getBooks(search?: string): Promise<Book[]> {
    if (search) {
      const searchLower = `%${search.toLowerCase()}%`;
      return await db.select().from(books).where(
        or(
          ilike(books.title, searchLower),
          ilike(books.author, searchLower),
          ilike(books.category, searchLower)
        )
      );
    }
    return await db.select().from(books);
  }

  async getBook(id: number): Promise<Book | undefined> {
    const [book] = await db.select().from(books).where(eq(books.id, id));
    return book;
  }

  async createBook(insertBook: InsertBook): Promise<Book> {
    const [book] = await db.insert(books).values(insertBook).returning();
    return book;
  }

  async updateBook(id: number, updates: UpdateBookRequest): Promise<Book | undefined> {
    const [updated] = await db.update(books)
      .set(updates)
      .where(eq(books.id, id))
      .returning();
    return updated;
  }

  async deleteBook(id: number): Promise<boolean> {
    const [deleted] = await db.delete(books)
      .where(eq(books.id, id))
      .returning();
    return !!deleted;
  }
}

export const storage = new DatabaseStorage();
