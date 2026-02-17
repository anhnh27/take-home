import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { memo } from "react";

interface SearchBarProps {
  search: string;
  setSearch: (search: string) => void;
}

const SearchBar = memo(({ search, setSearch }: SearchBarProps) => {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative max-w-sm flex-1">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by title…"
          className="pl-9"
        />
      </div>
    </div>
  );
});

export { SearchBar };
