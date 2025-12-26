import { Component } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ProductService } from '../../../services/product.service';
import { BulkUploadResponse } from '../../../models/product.model';

@Component({
  selector: 'app-bulk-upload',
  templateUrl: './bulk-upload.component.html',
  styleUrls: ['./bulk-upload.component.scss']
})
export class BulkUploadComponent {
  selectedFile: File | null = null;
  uploading = false;
  uploadResult: BulkUploadResponse | null = null;
  dragOver = false;

  constructor(
    private productService: ProductService,
    private snackBar: MatSnackBar
  ) {}

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    this.validateAndSetFile(file);
  }

  onFileDrop(event: DragEvent): void {
    event.preventDefault();
    this.dragOver = false;
    
    const files = event.dataTransfer?.files;
    if (files && files.length > 0) {
      this.validateAndSetFile(files[0]);
    }
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    this.dragOver = true;
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    this.dragOver = false;
  }

  private validateAndSetFile(file: File): void {
    if (!file) return;

    // Check file type
    const allowedTypes = ['.csv', '.xlsx'];
    const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
    
    if (!allowedTypes.includes(fileExtension)) {
      this.snackBar.open('Only CSV and XLSX files are allowed', 'Close', { duration: 3000 });
      return;
    }

    // Check file size (50MB limit)
    const maxSize = 50 * 1024 * 1024; // 50MB in bytes
    if (file.size > maxSize) {
      this.snackBar.open('File size cannot exceed 50MB', 'Close', { duration: 3000 });
      return;
    }

    this.selectedFile = file;
    this.uploadResult = null;
  }

  uploadFile(): void {
    if (!this.selectedFile) {
      this.snackBar.open('Please select a file first', 'Close', { duration: 3000 });
      return;
    }

    this.uploading = true;
    this.uploadResult = null;

    this.productService.bulkUpload(this.selectedFile).subscribe({
      next: (result) => {
        this.uploading = false;
        this.uploadResult = result;
        this.snackBar.open('Upload completed successfully', 'Close', { duration: 3000 });
      },
      error: (error) => {
        this.uploading = false;
        this.snackBar.open(error.error?.message || 'Upload failed', 'Close', { duration: 5000 });
      }
    });
  }

  clearFile(): void {
    this.selectedFile = null;
    this.uploadResult = null;
  }

  downloadSampleFile(): void {
    const csvContent = `name,price,categoryName,image
iPhone 15 Pro,999.99,Electronics,https://example.com/iphone.jpg
Samsung Galaxy S24,899.99,Electronics,https://example.com/samsung.jpg
MacBook Pro,1999.99,Computers,https://example.com/macbook.jpg`;

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'sample-products.csv';
    link.click();
    window.URL.revokeObjectURL(url);
  }
}