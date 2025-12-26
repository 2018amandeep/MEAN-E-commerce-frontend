export interface Category {
  id: number;
  name: string;
  uniqueId: string;
  createdAt: string;
  updatedAt: string;
  products?: Product[];
}

export interface CreateCategoryRequest {
  name: string;
}

export interface UpdateCategoryRequest {
  name?: string;
}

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