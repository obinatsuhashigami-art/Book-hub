import { z } from "zod";
import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { insertBookSchema } from "@shared/schema";

async function seedDatabase() {
  const books = await storage.getBooks();
  if (books.length === 0) {
    console.log("Seeding database with initial books...");
    await storage.createBook({
      title: "The Holy Geeta",
      author: "Swami Chinmayananda",
      category: "Scripture",
      quantity: 50,
      description: "A complete manual for life, providing a new vision to live by.",
      coverUrl: "https://upload.wikimedia.org/wikipedia/en/e/e2/The_Holy_Geeta.jpg"
    });
    await storage.createBook({
      title: "Self Unfoldment",
      author: "Swami Chinmayananda",
      category: "Self-Development",
      quantity: 30,
      description: "A step-by-step analysis of the thought development of Vedanta.",
      coverUrl: "https://m.media-amazon.com/images/I/71wLp-q+HGL._AC_UF1000,1000_QL80_.jpg"
    });
    await storage.createBook({
      title: "Art of Man Making",
      author: "Swami Chinmayananda",
      category: "Youth",
      quantity: 20,
      description: "Timeless guidance for the youth to unleash their potential.",
      coverUrl: "https://m.media-amazon.com/images/I/51r2XGg-HdL._AC_UF1000,1000_QL80_.jpg"
    });
    console.log("Seeding complete.");
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Seed on startup
  seedDatabase().catch(console.error);
  
  // GET /api/books (List with optional search)
  app.get(api.books.list.path, async (req, res) => {
    const search = req.query.search as string | undefined;
    const books = await storage.getBooks(search);
    res.json(books);
  });

  // GET /api/books/:id (Get single book)
  app.get(api.books.get.path, async (req, res) => {
    const book = await storage.getBook(Number(req.params.id));
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    res.json(book);
  });

  // POST /api/books (Create book)
  app.post(api.books.create.path, async (req, res) => {
    try {
      const input = api.books.create.input.parse(req.body);
      const book = await storage.createBook(input);
      res.status(201).json(book);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // PUT /api/books/:id (Update book)
  app.put(api.books.update.path, async (req, res) => {
    try {
      const input = api.books.update.input.parse(req.body);
      const book = await storage.updateBook(Number(req.params.id), input);
      if (!book) {
        return res.status(404).json({ message: 'Book not found' });
      }
      res.json(book);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // DELETE /api/books/:id (Delete book)
  app.delete(api.books.delete.path, async (req, res) => {
    const success = await storage.deleteBook(Number(req.params.id));
    if (!success) {
      return res.status(404).json({ message: 'Book not found' });
    }
    res.status(204).send();
  });

  return httpServer;
}
