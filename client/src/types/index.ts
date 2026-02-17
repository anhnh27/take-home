export interface Book {
  id: string;
  title: string;
  ownerId: string;
  ownerName: string;
  isAvailable: boolean;
}

export interface Owner {
  id: string;
  fullName: string;
}

export interface CreateBook {
  title: string;
  ownerId: string;
  isAvailable: boolean;
}

export interface UpdateBook {
  id: string;
  title: string;
  ownerId: string;
  isAvailable: boolean;
}

export type Availability = "available" | "unavailable";

export interface PagedResult<T> {
  items: T[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
