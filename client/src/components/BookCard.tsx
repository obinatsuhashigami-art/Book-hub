import { Link } from "wouter";
import { Book } from "@shared/schema";
import { motion } from "framer-motion";
import { Book as BookIcon } from "lucide-react";

interface BookCardProps {
  book: Book;
  index?: number;
}

export function BookCard({ book, index = 0 }: BookCardProps) {
  return (
    <Link href={`/book/${book.id}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: index * 0.05 }}
        className="group relative bg-white dark:bg-card rounded-xl border border-border shadow-sm hover:shadow-xl transition-all duration-300 h-full overflow-hidden cursor-pointer flex flex-col"
      >
        {/* Image Container */}
        <div className="aspect-[2/3] w-full overflow-hidden bg-secondary relative">
          {book.coverUrl ? (
            <img 
              src={book.coverUrl} 
              alt={book.title} 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-secondary/50 text-muted-foreground">
              <BookIcon className="w-12 h-12 opacity-20" />
            </div>
          )}
          
          {/* Quantity Badge */}
          <div className="absolute top-3 right-3">
            <span className={`
              px-3 py-1 rounded-full text-xs font-bold shadow-sm backdrop-blur-md
              ${book.quantity > 0 
                ? "bg-green-100/90 text-green-700 border border-green-200" 
                : "bg-red-100/90 text-red-700 border border-red-200"}
            `}>
              {book.quantity > 0 ? `${book.quantity} Available` : "Out of Stock"}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-1">
          <div className="text-xs font-semibold tracking-wider text-primary uppercase mb-2">
            {book.category}
          </div>
          <h3 className="font-display font-bold text-xl text-foreground mb-1 leading-tight group-hover:text-primary transition-colors line-clamp-2">
            {book.title}
          </h3>
          <p className="text-sm text-muted-foreground font-medium mb-4">
            by {book.author}
          </p>
          
          <div className="mt-auto pt-4 border-t border-border/50 flex justify-between items-center text-sm">
            <span className="text-muted-foreground group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
              View Details →
            </span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
