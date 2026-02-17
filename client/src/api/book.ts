import type { Book, CreateBook, PagedResult, UpdateBook } from "@/types";
import { client } from "./client";

export const getBooks = async (query?: string, page = 1, pageSize = 10) => {
  const params = new URLSearchParams();
  if (query) params.append("title", query);
  params.append("page", page.toString());
  params.append("pageSize", pageSize.toString());

  const response = await client.get<PagedResult<Book>>(
    `/books?${params.toString()}`,
  );
  return response.data;
};

export const createBook = async (book: CreateBook) => {
  const response = await client.post("/books", book);
  return response.data;
};

export const updateBook = async (book: UpdateBook) => {
  const response = await client.put("/books", book);
  return response.data;
};

export const deleteBook = async (id: string) => {
  await client.patch(`/books/${id}`);
};
