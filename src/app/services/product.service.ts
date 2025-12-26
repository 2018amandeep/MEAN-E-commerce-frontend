import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@env/environment';
import { 
  Product, 
  CreateProductRequest, 
  UpdateProductRequest, 
  ProductQueryParams, 
  ProductListResponse,
  BulkUploadResponse 
} from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private readonly API_URL = `${environment.apiUrl}/products`;
  private readonly UPLOAD_URL = `${environment.apiUrl}/upload`;
  private readonly REPORTS_URL = `${environment.apiUrl}/reports`;

  constructor(private http: HttpClient) {}

  getAll(params?: ProductQueryParams): Observable<ProductListResponse> {
    let httpParams = new HttpParams();
    
    if (params) {
      Object.keys(params).forEach(key => {
        const value = params[key as keyof ProductQueryParams];
        if (value !== undefined && value !== null) {
          httpParams = httpParams.set(key, value.toString());
        }
      });
    }

    return this.http.get<ProductListResponse>(this.API_URL, { params: httpParams });
  }

  getById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.API_URL}/${id}`);
  }

  create(data: CreateProductRequest): Observable<Product> {
    return this.http.post<Product>(this.API_URL, data);
  }

  update(id: number, data: UpdateProductRequest): Observable<Product> {
    return this.http.patch<Product>(`${this.API_URL}/${id}`, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }

  bulkUpload(file: File): Observable<BulkUploadResponse> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<BulkUploadResponse>(`${this.UPLOAD_URL}/bulk-products`, formData);
  }

  downloadCSVReport(params?: ProductQueryParams): Observable<Blob> {
    let httpParams = new HttpParams();
    
    if (params) {
      Object.keys(params).forEach(key => {
        const value = params[key as keyof ProductQueryParams];
        if (value !== undefined && value !== null) {
          httpParams = httpParams.set(key, value.toString());
        }
      });
    }

    return this.http.get(`${this.REPORTS_URL}/products/csv`, {
      params: httpParams,
      responseType: 'blob'
    });
  }

  downloadXLSXReport(params?: ProductQueryParams): Observable<Blob> {
    let httpParams = new HttpParams();
    
    if (params) {
      Object.keys(params).forEach(key => {
        const value = params[key as keyof ProductQueryParams];
        if (value !== undefined && value !== null) {
          httpParams = httpParams.set(key, value.toString());
        }
      });
    }

    return this.http.get(`${this.REPORTS_URL}/products/xlsx`, {
      params: httpParams,
      responseType: 'blob'
    });
  }
}