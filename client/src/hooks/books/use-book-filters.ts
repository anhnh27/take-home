import { useDebounce } from "@/hooks/use-debounce";
import { useCallback, useState } from "react";

export const useBookFilters = () => {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const debouncedSearchQuery = useDebounce(search, 500);
  const isStale = search !== debouncedSearchQuery;

  const onSearchChange = useCallback((value: string) => {
    setSearch(value);
    setCurrentPage(1);
  }, []);

  return {
    search,
    currentPage,
    isStale,
    debouncedSearchQuery,
    setCurrentPage,
    setSearch: onSearchChange,
  };
};
