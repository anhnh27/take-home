import { createBook, updateBook, deleteBook } from "@/api/book";
import type { CreateBook, UpdateBook } from "@/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useCallback } from "react";
import toast from "react-hot-toast";

export const useBookMutations = () => {
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: createBook,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["books"] });
      toast.success("Book created successfully");
    },
    onError: () => {
      toast.error("Failed to create book");
    },
  });

  const updateMutation = useMutation({
    mutationFn: updateBook,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["books"] });
      toast.success("Book updated successfully");
    },
    onError: () => {
      toast.error("Failed to update book");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteBook,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["books"] });
      toast.success("Book deleted successfully");
    },
    onError: () => {
      toast.error("Failed to delete book");
    },
  });

  const onCreate = useCallback(
    (data: CreateBook) => {
      createMutation.mutate(data);
    },
    [createMutation],
  );

  const onUpdate = useCallback(
    (data: UpdateBook) => {
      updateMutation.mutate(data);
    },
    [updateMutation],
  );

  const onDelete = useCallback(
    (id: string) => {
      deleteMutation.mutate(id);
    },
    [deleteMutation],
  );

  return {
    onCreate,
    onUpdate,
    onDelete,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
  };
};
