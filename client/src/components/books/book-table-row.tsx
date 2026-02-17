import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TableCell, TableRow } from "@/components/ui/table";
import type { Book } from "@/types";
import { DownloadIcon, Trash2, UploadIcon } from "lucide-react";
import { memo } from "react";

interface BookTableRowProps {
  book: Book;
  onAction: (type: "toggle-availablity" | "delete", id: string) => void;
}

const BookTableRow = memo(
  ({
    book: { id, title, ownerName, isAvailable },
    onAction,
  }: BookTableRowProps) => {
    return (
      <TableRow key={id} className="h-18 text-center">
        <TableCell className="font-medium">
          <div className="line-clamp-1">{title}</div>
        </TableCell>
        <TableCell>
          <div className="line-clamp-1">{ownerName}</div>
        </TableCell>
        <TableCell>
          <Badge
            variant={isAvailable ? "default" : "secondary"}
            className={
              isAvailable
                ? "bg-emerald-500/15 text-emerald-700 hover:bg-emerald-500/25 dark:text-emerald-400"
                : "bg-amber-500/15 text-amber-700 hover:bg-amber-500/25 dark:text-amber-400"
            }
          >
            {isAvailable ? "Available" : "Unavailable"}
          </Badge>
        </TableCell>
        <TableCell className="text-center">
          <div className="flex items-center justify-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => onAction("toggle-availablity", id)}
            >
              {isAvailable ? (
                <UploadIcon className="h-4 w-4" />
              ) : (
                <DownloadIcon className="h-4 w-4" />
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-destructive hover:text-destructive"
              onClick={() => onAction("delete", id)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </TableCell>
      </TableRow>
    );
  },
);

BookTableRow.displayName = "BookTableRow";

export { BookTableRow };
