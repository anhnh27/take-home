import { getOwners } from "@/api/owner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Owner, CreateBook } from "@/types";
import { useQuery } from "@tanstack/react-query";
import { memo, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createBookSchema, type CreateBookFormValues } from "./schema";

interface BookFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: CreateBook) => void;
}

const BookFormDialog = memo(
  ({ open, onOpenChange, onSubmit }: BookFormDialogProps) => {
    const {
      register,
      handleSubmit,
      control,
      reset,
      formState: { errors },
    } = useForm<CreateBookFormValues>({
      resolver: zodResolver(createBookSchema),
      defaultValues: {
        title: "",
        ownerId: "",
        isAvailable: true,
      },
    });

    const { data: owners } = useQuery<Owner[]>({
      queryKey: ["owners"],
      queryFn: getOwners,
      enabled: open,
    });

    useEffect(() => {
      if (!open) {
        reset();
      }
    }, [open, reset]);

    const onFormSubmit = (data: CreateBookFormValues) => {
      onSubmit(data as CreateBook);
      onOpenChange(false);
    };

    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-md bg-white">
          <DialogHeader>
            <DialogTitle>Add New Book</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                {...register("title")}
                placeholder="Enter book title"
                className={
                  errors.title
                    ? "border-destructive focus-visible:ring-destructive"
                    : ""
                }
              />
              {errors.title && (
                <p className="text-sm font-medium text-destructive">
                  {errors.title.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="owner">Owner</Label>
              <Controller
                name="ownerId"
                control={control}
                render={({ field }) => (
                  <Select
                    onValueChange={field.onChange}
                    value={field.value}
                    defaultValue={field.value}
                  >
                    <SelectTrigger
                      id="owner"
                      className={
                        errors.ownerId
                          ? "border-destructive focus-visible:ring-destructive"
                          : ""
                      }
                    >
                      <SelectValue placeholder="Select an owner" />
                    </SelectTrigger>
                    <SelectContent>
                      {owners?.map((owner) => (
                        <SelectItem key={owner.id} value={owner.id}>
                          {owner.fullName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.ownerId && (
                <p className="text-sm font-medium text-destructive">
                  {errors.ownerId.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label>Availability</Label>
              <Controller
                name="isAvailable"
                control={control}
                render={({ field }) => (
                  <Select
                    value={field.value ? "available" : "unavailable"}
                    onValueChange={(v) => field.onChange(v === "available")}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="available">Available</SelectItem>
                      <SelectItem value="unavailable">Unavailable</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
              >
                Cancel
              </Button>
              <Button type="submit" variant="default">
                Add Book
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    );
  },
);

export { BookFormDialog };
