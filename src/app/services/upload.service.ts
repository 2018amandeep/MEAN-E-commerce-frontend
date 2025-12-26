import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@env/environment';
import { UploadResponse } from '../models/interfaces';

@Injectable({
  providedIn: 'root'
})
export class UploadService {
  private readonly API_URL = `${environment.apiUrl}/upload`;

  constructor(private http: HttpClient) {}

  bulkUploadProducts(file: File): Observable<UploadResponse> {
    const formData = new FormData();
    formData.append('file', file);

    return this.http.post<UploadResponse>(`${this.API_URL}/bulk-products`, formData);
  }

  downloadProductsCSV(params: any = {}): void {
    const queryString = new URLSearchParams(params).toString();
    const url = `${environment.apiUrl}/reports/products/csv?${queryString}`;
    window.open(url, '_blank');
  }

  downloadProductsXLSX(params: any = {}): void {
    const queryString = new URLSearchParams(params).toString();
    const url = `${environment.apiUrl}/reports/products/xlsx?${queryString}`;
    window.open(url, '_blank');
  }
}