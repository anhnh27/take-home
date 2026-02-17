import type { Book } from "@/types";
import { useCallback, useState } from "react";

export const useDeleteBookDialog = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book>();

  const toggleDialog = useCallback((book?: Book) => {
    setIsOpen((prev) => !prev);
    setSelectedBook(book);
  }, []);

  return {
    isOpen,
    toggleDialog,
    selectedBook,
  };
};
