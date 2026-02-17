import { getBooks } from "@/api/book";
import type { Book, PagedResult } from "@/types";
import { useQuery } from "@tanstack/react-query";

interface UseBooksProps {
  searchQuery: string;
  page: number;
}

export const useBooks = ({ searchQuery, page }: UseBooksProps) => {
  const {
    data: pagedBooks,
    error,
    isLoading,
  } = useQuery<PagedResult<Book>>({
    queryKey: ["books", searchQuery, page],
    queryFn: () => getBooks(searchQuery, page),
  });

  const { items: books, totalPages } = pagedBooks || {
    items: [],
    totalPages: 1,
  };

  return {
    books,
    totalPages,
    isLoading,
    error,
  };
};
