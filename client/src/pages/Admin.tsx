import { useState } from "react";
import { useBooks, useCreateBook, useUpdateBook, useDeleteBook } from "@/hooks/use-books";
import { type InsertBook, type Book } from "@shared/schema";
import { Link } from "wouter";
import { Navbar } from "@/components/Navbar";
import { BookForm } from "@/components/BookForm";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Plus, Pencil, Trash2, Search, ArrowLeft, ShieldCheck } from "lucide-react";

export default function Admin() {
  const [search, setSearch] = useState("");
  const { data: books, isLoading } = useBooks(search);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);

  const createBook = useCreateBook();
  const updateBook = useUpdateBook();
  const deleteBook = useDeleteBook();

  const handleCreate = async (data: InsertBook) => {
    await createBook.mutateAsync(data);
    setIsCreateOpen(false);
  };

  const handleUpdate = async (data: InsertBook) => {
    if (!editingBook) return;
    await updateBook.mutateAsync({ id: editingBook.id, ...data });
    setEditingBook(null);
  };

  const handleDelete = async (id: number) => {
    await deleteBook.mutateAsync(id);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Simple Admin Header */}
      <header className="bg-foreground text-background py-4 px-6 sticky top-0 z-30 shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/">
              <Button variant="ghost" size="icon" className="text-background hover:bg-white/10 hover:text-white">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-green-500" />
              <h1 className="text-xl font-bold font-mono tracking-wider">ADMIN_PANEL</h1>
            </div>
          </div>
          <div className="text-xs font-mono opacity-60">
            SESSION: ACTIVE
          </div>
        </div>
      </header>

      <main className="flex-1 container-page py-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h2 className="text-3xl font-display font-bold">Inventory Management</h2>
            <p className="text-muted-foreground mt-1">Manage catalog, stock, and details.</p>
          </div>
          
          <div className="flex items-center gap-4 w-full md:w-auto">
             <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Search inventory..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 bg-white"
              />
            </div>

            <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
                  <Plus className="w-4 h-4" /> Add Book
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Add New Book</DialogTitle>
                  <DialogDescription>
                    Enter the details of the new book to add to the catalog.
                  </DialogDescription>
                </DialogHeader>
                <BookForm 
                  onSubmit={handleCreate} 
                  isSubmitting={createBook.isPending} 
                  submitLabel="Add Book"
                />
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-border overflow-hidden">
          <Table>
            <TableHeader className="bg-secondary/30">
              <TableRow>
                <TableHead className="w-[80px]">Cover</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Author</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="text-center">Stock</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-32 text-center text-muted-foreground">
                    Loading inventory...
                  </TableCell>
                </TableRow>
              ) : books?.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-32 text-center text-muted-foreground">
                    No books found. Add one to get started.
                  </TableCell>
                </TableRow>
              ) : (
                books?.map((book) => (
                  <TableRow key={book.id}>
                    <TableCell>
                      <div className="w-10 h-14 bg-secondary rounded overflow-hidden">
                        {book.coverUrl && (
                          <img src={book.coverUrl} alt="" className="w-full h-full object-cover" />
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="font-medium font-display">{book.title}</TableCell>
                    <TableCell>{book.author}</TableCell>
                    <TableCell>
                      <span className="inline-block px-2 py-0.5 rounded text-xs bg-secondary text-secondary-foreground font-medium">
                        {book.category}
                      </span>
                    </TableCell>
                    <TableCell className="text-center">
                      <span className={`font-mono font-bold ${book.quantity === 0 ? 'text-red-500' : 'text-green-600'}`}>
                        {book.quantity}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        {/* Edit Button */}
                        <Dialog open={!!editingBook && editingBook.id === book.id} onOpenChange={(open) => !open && setEditingBook(null)}>
                          <DialogTrigger asChild>
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="h-8 w-8 hover:bg-blue-50 hover:text-blue-600"
                              onClick={() => setEditingBook(book)}
                            >
                              <Pencil className="w-4 h-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle>Edit Book</DialogTitle>
                              <DialogDescription>
                                Update the details for "{book.title}"
                              </DialogDescription>
                            </DialogHeader>
                            <BookForm 
                              initialData={book}
                              onSubmit={handleUpdate}
                              isSubmitting={updateBook.isPending}
                              submitLabel="Save Changes"
                            />
                          </DialogContent>
                        </Dialog>

                        {/* Delete Button */}
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-red-50 hover:text-red-600">
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                              <AlertDialogDescription>
                                This action cannot be undone. This will permanently delete 
                                <strong> "{book.title}"</strong> from the catalog.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction 
                                onClick={() => handleDelete(book.id)}
                                className="bg-red-500 hover:bg-red-600 focus:ring-red-500"
                              >
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </main>
    </div>
  );
}
