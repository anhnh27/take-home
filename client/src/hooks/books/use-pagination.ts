import { DEFAULT_PAGE_SIZE } from "@/components/books/constants";
import { useState } from "react";

const usePagination = (total: number) => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = total ? Math.ceil(total / DEFAULT_PAGE_SIZE) : 1;
  const safeCurrentPage = Math.min(currentPage, totalPages);

  return {
    totalPages,
    safeCurrentPage,
    currentPage,
    setCurrentPage,
  };
};

export { usePagination };
