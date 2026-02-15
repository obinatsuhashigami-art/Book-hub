import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { BookCard } from "@/components/BookCard";
import { useBooks } from "@/hooks/use-books";
import { Input } from "@/components/ui/input";
import { Search, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import cmLogo from "@assets/chinmaya-Mission_1771157588153.png";

export default function Home() {
  const [search, setSearch] = useState("");
  const { data: books, isLoading, error } = useBooks(search);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-secondary/30 py-16 md:py-24 overflow-hidden">
          {/* Decorative background pattern */}
          <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#f97316_1px,transparent_1px)] [background-size:20px_20px]" />
          
          <div className="container-page relative z-10 text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex justify-center mb-8">
                <img src={cmLogo} alt="Chinmaya Mission" className="w-24 h-24 object-contain" />
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-foreground mb-6">
                Wisdom for <span className="text-primary italic">Modern Life</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
                Discover the timeless teachings of Vedanta through our curated collection of books from Chinmaya Mission.
              </p>
              
              {/* Search Bar */}
              <div className="relative max-w-xl mx-auto group">
                <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative flex items-center bg-white shadow-lg rounded-full px-6 py-3 border border-border focus-within:ring-2 focus-within:ring-primary/20 transition-all">
                  <Search className="w-5 h-5 text-muted-foreground mr-3" />
                  <Input 
                    placeholder="Search by title, author, or category..." 
                    className="border-none shadow-none focus-visible:ring-0 p-0 text-lg bg-transparent placeholder:text-muted-foreground/50 h-auto"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Catalog Section */}
        <section className="container-page py-16">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-display font-bold">Catalog</h2>
              <p className="text-muted-foreground mt-2">
                {books ? `${books.length} titles available` : "Loading library..."}
              </p>
            </div>
          </div>

          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="w-10 h-10 animate-spin text-primary mb-4" />
              <p className="text-muted-foreground animate-pulse">Fetching wisdom...</p>
            </div>
          ) : error ? (
            <div className="text-center py-20 text-red-500 bg-red-50 rounded-xl border border-red-100">
              <p>Failed to load books. Please try again later.</p>
            </div>
          ) : books && books.length === 0 ? (
            <div className="text-center py-20 bg-secondary/20 rounded-xl border border-dashed border-border">
              <h3 className="text-xl font-medium text-muted-foreground">No books found matching "{search}"</h3>
              <p className="text-sm text-muted-foreground/70 mt-2">Try adjusting your search query.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {books?.map((book, idx) => (
                <BookCard key={book.id} book={book} index={idx} />
              ))}
            </div>
          )}
        </section>
      </main>
      
      {/* Footer */}
      <footer className="bg-white border-t border-border/50 py-12">
        <div className="container-page text-center">
          <div className="mb-6 flex justify-center">
            <img src={cmLogo} alt="Chinmaya Mission" className="w-16 h-16 object-contain" />
          </div>
          <p className="font-display font-bold text-lg mb-2">Chinmaya Mission</p>
          <p className="text-sm text-muted-foreground">© 2025 Publications Division. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
