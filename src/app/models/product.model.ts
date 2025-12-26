import { Category } from './category.model';

export interface Product {
  id: number;
  name: string;
  image?: string;
  price: number;
  uniqueId: string;
  categoryId: number;
  createdById: number;
  createdAt: string;
  updatedAt: string;
  category?: Category;
}

export interface CreateProductRequest {
  name: string;
  image?: string;
  price: number;
  categoryId: number;
}

export interface UpdateProductRequest {
  name?: string;
  image?: string;
  price?: number;
  categoryId?: number;
}

export interface ProductQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  sortBy?: ProductSortBy;
  minPrice?: number;
  maxPrice?: number;
}

export enum ProductSortBy {
  PRICE_ASC = 'price_asc',
  PRICE_DESC = 'price_desc',
  NAME_ASC = 'name_asc',
  NAME_DESC = 'name_desc',
  CREATED_ASC = 'created_asc',
  CREATED_DESC = 'created_desc',
}

export interface ProductListResponse {
  data: Product[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface BulkUploadResponse {
  message: string;
  processed: number;
  failed: number;
  errors?: string[];
}