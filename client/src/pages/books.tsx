import { BookFormDialog } from "@/components/books/book-form-dialog";
import { BookTable } from "@/components/books/book-table";
import { DeleteConfirmation } from "@/components/books/delete-confirmation";
import { Pagination } from "@/components/shared/pagination";
import { SearchBar } from "@/components/books/search-bar";
import { useBookFilters } from "@/hooks/books/use-book-filters";
import { useBookMutations } from "@/hooks/books/use-book-mutations";
import { useBooks } from "@/hooks/books/use-books";
import { BookOpen, LoaderPinwheel, Plus, TriangleAlert } from "lucide-react";
import { useDeleteBookDialog } from "@/hooks/books/use-delete-book-dialog";
import { useAddBookDialog } from "@/hooks/books/use-add-book-dialog";
import { useCallback } from "react";
import { Button } from "@/components/ui/button";

const Books = () => {
  const {
    search,
    setSearch,
    currentPage,
    setCurrentPage,
    debouncedSearchQuery,
    isStale,
  } = useBookFilters();

  const { books, totalPages, isLoading, error } = useBooks({
    searchQuery: debouncedSearchQuery,
    page: currentPage,
  });

  const { toggleDialog: toggleAddDialog, isOpen: isAddDialogOpen } =
    useAddBookDialog();

  const { onCreate, onUpdate, onDelete } = useBookMutations();

  const {
    isOpen: isDeleteDialogOpen,
    toggleDialog: toggleDeleteDialog,
    selectedBook,
  } = useDeleteBookDialog();

  const onAction = useCallback(
    (type: "toggle-availablity" | "delete", id: string) => {
      const book = books.find((book) => book.id === id);
      if (!book) {
        alert("Book not found!!!");
        return;
      }

      if (type === "toggle-availablity") {
        onUpdate({
          ...book,
          isAvailable: !book.isAvailable,
        });
      } else {
        toggleDeleteDialog(book);
      }
    },
    [books, onUpdate, toggleDeleteDialog],
  );

  return (
    <div className="min-h-screen bg-background px-4 py-10 sm:px-8">
      <div className="relative mx-auto max-w-4xl">
        <div className="mb-8 flex items-center gap-3">
          <BookOpen className="h-7 w-7 text-primary" />
          <h1 className="text-2xl font-bold tracking-tight">Library</h1>
        </div>

        {!error && <SearchBar search={search} setSearch={setSearch} />}

        {isLoading ? (
          <div className="flex min-h-[400px] items-center justify-center">
            <LoaderPinwheel className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : error ? (
          <div className="flex min-h-[400px] flex-col items-center justify-center gap-2">
            <TriangleAlert className="h-10 w-10 text-destructive" />
            <p className="text-destructive font-medium">
              Something went wrong, please try again.
            </p>
          </div>
        ) : (
          <>
            <BookTable
              books={books}
              onAction={onAction}
              search={search}
              isStale={isStale}
            />

            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                setCurrentPage={setCurrentPage}
              />
            )}
          </>
        )}

        {!error && (
          <Button
            onClick={toggleAddDialog}
            className="absolute bottom-0 right-0"
          >
            <Plus className="h-4 w-4" /> Add Book
          </Button>
        )}
      </div>

      <BookFormDialog
        open={isAddDialogOpen}
        onSubmit={onCreate}
        onOpenChange={toggleAddDialog}
      />

      <DeleteConfirmation
        isOpen={isDeleteDialogOpen}
        title={selectedBook?.title ?? ""}
        onConfirmed={() => onDelete(selectedBook?.id ?? "")}
        onOpenChange={() => toggleDeleteDialog()}
      />
    </div>
  );
};

export { Books };
