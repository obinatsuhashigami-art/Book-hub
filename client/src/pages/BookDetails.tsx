import { Link, useRoute } from "wouter";
import { Navbar } from "@/components/Navbar";
import { useBook } from "@/hooks/use-books";
import { Button } from "@/components/ui/button";
import { ArrowLeft, BookOpen, User, Tag, Loader2, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function BookDetails() {
  const [, params] = useRoute("/book/:id");
  const id = params ? parseInt(params.id) : 0;
  const { data: book, isLoading, error } = useBook(id);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  if (error || !book) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
          <div className="bg-red-50 p-6 rounded-full mb-4">
            <AlertCircle className="w-10 h-10 text-red-500" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Book Not Found</h2>
          <p className="text-muted-foreground mb-6">The book you are looking for does not exist or has been removed.</p>
          <Link href="/">
            <Button variant="outline">Back to Catalog</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-1 container-page py-12">
        <Link href="/">
          <Button variant="ghost" className="mb-8 hover:bg-secondary/50 group pl-0">
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Catalog
          </Button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column - Image */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4 xl:col-span-4"
          >
            <div className="aspect-[2/3] w-full rounded-xl overflow-hidden shadow-2xl bg-white border border-border relative group">
              {book.coverUrl ? (
                <img 
                  src={book.coverUrl} 
                  alt={book.title} 
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-secondary/30 text-muted-foreground p-8 text-center">
                  <BookOpen className="w-16 h-16 mb-4 opacity-20" />
                  <p className="text-sm">No Cover Image</p>
                </div>
              )}
              
              {/* Overlay Badge */}
              <div className="absolute top-4 right-4">
                 <span className={`
                  px-4 py-2 rounded-full text-sm font-bold shadow-lg backdrop-blur-md
                  ${book.quantity > 0 
                    ? "bg-green-500 text-white" 
                    : "bg-red-500 text-white"}
                `}>
                  {book.quantity > 0 ? "In Stock" : "Sold Out"}
                </span>
              </div>
            </div>
            
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="bg-secondary/20 p-4 rounded-xl text-center border border-border">
                <span className="block text-2xl font-bold text-primary">{book.quantity}</span>
                <span className="text-xs text-muted-foreground uppercase tracking-wider">Available</span>
              </div>
              <div className="bg-secondary/20 p-4 rounded-xl text-center border border-border">
                <span className="block text-2xl font-bold text-foreground">
                  {book.id}
                </span>
                <span className="text-xs text-muted-foreground uppercase tracking-wider">SKU ID</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Details */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-8 xl:col-span-8 flex flex-col"
          >
            <div className="mb-2">
              <span className="inline-flex items-center text-sm font-semibold text-primary uppercase tracking-wider bg-primary/5 px-3 py-1 rounded-full">
                <Tag className="w-3 h-3 mr-2" />
                {book.category}
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground mb-4 leading-tight">
              {book.title}
            </h1>

            <div className="flex items-center text-lg text-muted-foreground mb-8">
              <User className="w-5 h-5 mr-2" />
              <span className="font-medium">By {book.author}</span>
            </div>

            <div className="prose prose-lg text-muted-foreground max-w-none mb-10 leading-relaxed border-t border-b border-border py-8">
              <h3 className="text-foreground font-display font-bold mb-4">About this book</h3>
              <p className="whitespace-pre-line">{book.description}</p>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
