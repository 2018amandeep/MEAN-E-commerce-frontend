/**
 * TypeScript interfaces for type-safe API communication
 * Ensures consistency between frontend and backend data structures
 */

/**
 * User interface for authentication and user management
 */
export interface User {
  id: number;
  email: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * Authentication response interface
 */
export interface AuthResponse {
  access_token: string;
  user: User;
}

/**
 * Login request interface
 */
export interface LoginRequest {
  email: string;
  password: string;
}

/**
 * Registration request interface
 */
export interface RegisterRequest {
  email: string;
  password: string;
}

/**
 * Category interface for product categorization
 */
export interface Category {
  id: number;
  name: string;
  uniqueId: string;
  createdAt: string;
  updatedAt: string;
  products?: Product[];
}

/**
 * Product interface for product management
 */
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
  createdBy?: User;
}

/**
 * Product creation request interface
 */
export interface CreateProductRequest {
  name: string;
  image?: string;
  price: number;
  categoryId: number;
}

/**
 * Product update request interface
 */
export interface UpdateProductRequest {
  name?: string;
  image?: string;
  price?: number;
  categoryId?: number;
}

/**
 * Category creation request interface
 */
export interface CreateCategoryRequest {
  name: string;
}

/**
 * Category update request interface
 */
export interface UpdateCategoryRequest {
  name?: string;
}

/**
 * Product query parameters for filtering and pagination
 */
export interface ProductQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  sortBy?: ProductSortBy;
  minPrice?: number;
  maxPrice?: number;
}

/**
 * Product sorting options enum
 */
export enum ProductSortBy {
  PRICE_ASC = 'price_asc',
  PRICE_DESC = 'price_desc',
  NAME_ASC = 'name_asc',
  NAME_DESC = 'name_desc',
  CREATED_ASC = 'created_asc',
  CREATED_DESC = 'created_desc',
}

/**
 * Paginated response interface for list endpoints
 */
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

/**
 * API error response interface
 */
export interface ApiError {
  statusCode: number;
  message: string | string[];
  error: string;
}

/**
 * File upload response interface
 */
export interface UploadResponse {
  message: string;
  processed: number;
  errors?: string[];
}

/**
 * Bulk upload progress interface
 */
export interface UploadProgress {
  loaded: number;
  total: number;
  percentage: number;
}