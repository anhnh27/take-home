import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { type Book } from "@/types";
import { cn } from "@/utils";
import { BookTableRow } from "./book-table-row";

const BookTable = ({
  books,
  search,
  isStale,
  onAction,
}: {
  books: Book[];
  search?: string;
  isStale?: boolean;
  onAction: (type: "toggle-availablity" | "delete", id: string) => void;
}) => {
  return (
    <div
      className={cn(
        "rounded-lg border bg-card transition-opacity duration-200",
        isStale && "opacity-50",
      )}
    >
      <Table className="table-fixed">
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="text-center">Title</TableHead>
            <TableHead className="text-center">Owner</TableHead>
            <TableHead className="text-center">Availability</TableHead>
            <TableHead className="text-center">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {books.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={4}
                className="h-full text-center text-muted-foreground"
              >
                {search
                  ? "No books match your search."
                  : "No books yet. Add one to get started!"}
              </TableCell>
            </TableRow>
          ) : (
            <>
              {books.map((book) => (
                <BookTableRow key={book.id} book={book} onAction={onAction} />
              ))}
              {Array.from({ length: Math.max(0, 10 - books.length) }).map(
                (_, index) => (
                  <TableRow key={`empty-${index}`} className="border-non">
                    <TableCell colSpan={4} className="h-18" />
                  </TableRow>
                ),
              )}
            </>
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export { BookTable };
