import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { ProductService } from '../../../services/product.service';
import { CategoryService } from '../../../services/category.service';
import { Product, ProductQueryParams, ProductSortBy } from '../../../models/product.model';
import { Category } from '../../../models/category.model';
import { ProductFormComponent } from '../product-form/product-form.component';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent implements OnInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  displayedColumns: string[] = ['name', 'category', 'price', 'createdAt', 'actions'];
  dataSource = new MatTableDataSource<Product>();
  
  loading = false;
  totalItems = 0;
  pageSize = 10;
  currentPage = 0;
  
  searchControl = new FormControl('');
  categoryControl = new FormControl('');
  sortControl = new FormControl(ProductSortBy.CREATED_DESC);
  minPriceControl = new FormControl();
  maxPriceControl = new FormControl();
  
  categories: Category[] = [];
  sortOptions = [
    { value: ProductSortBy.CREATED_DESC, label: 'Newest First' },
    { value: ProductSortBy.CREATED_ASC, label: 'Oldest First' },
    { value: ProductSortBy.NAME_ASC, label: 'Name A-Z' },
    { value: ProductSortBy.NAME_DESC, label: 'Name Z-A' },
    { value: ProductSortBy.PRICE_ASC, label: 'Price Low-High' },
    { value: ProductSortBy.PRICE_DESC, label: 'Price High-Low' }
  ];

  constructor(
    private productService: ProductService,
    private categoryService: CategoryService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadCategories();
    this.loadProducts();
    this.setupFilters();
  }

  private setupFilters(): void {
    // Search filter
    this.searchControl.valueChanges
      .pipe(debounceTime(300), distinctUntilChanged())
      .subscribe(() => this.loadProducts());

    // Category filter
    this.categoryControl.valueChanges.subscribe(() => this.loadProducts());

    // Sort filter
    this.sortControl.valueChanges.subscribe(() => this.loadProducts());

    // Price filters
    this.minPriceControl.valueChanges
      .pipe(debounceTime(500), distinctUntilChanged())
      .subscribe(() => this.loadProducts());

    this.maxPriceControl.valueChanges
      .pipe(debounceTime(500), distinctUntilChanged())
      .subscribe(() => this.loadProducts());
  }

  private loadCategories(): void {
    this.categoryService.getAll().subscribe({
      next: (categories) => {
        this.categories = categories;
      },
      error: (error) => {
        this.snackBar.open('Failed to load categories', 'Close', { duration: 3000 });
      }
    });
  }

  loadProducts(): void {
    this.loading = true;
    
    const params: ProductQueryParams = {
      page: this.currentPage + 1,
      limit: this.pageSize,
      search: this.searchControl.value || undefined,
      category: this.categoryControl.value || undefined,
      sortBy: this.sortControl.value || ProductSortBy.CREATED_DESC,
      minPrice: this.minPriceControl.value || undefined,
      maxPrice: this.maxPriceControl.value || undefined
    };

    this.productService.getAll(params).subscribe({
      next: (response) => {
        this.dataSource.data = response.data;
        this.totalItems = response.total;
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
        this.snackBar.open('Failed to load products', 'Close', { duration: 3000 });
      }
    });
  }

  onPageChange(event: PageEvent): void {
    this.currentPage = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadProducts();
  }

  clearFilters(): void {
    this.searchControl.setValue('');
    this.categoryControl.setValue('');
    this.minPriceControl.setValue('');
    this.maxPriceControl.setValue('');
    this.sortControl.setValue(ProductSortBy.CREATED_DESC);
  }

  openProductForm(product?: Product): void {
    const dialogRef = this.dialog.open(ProductFormComponent, {
      width: '600px',
      data: product
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadProducts();
      }
    });
  }

  deleteProduct(product: Product): void {
    if (confirm(`Are you sure you want to delete "${product.name}"?`)) {
      this.productService.delete(product.id).subscribe({
        next: () => {
          this.snackBar.open('Product deleted successfully', 'Close', { duration: 3000 });
          this.loadProducts();
        },
        error: (error) => {
          this.snackBar.open('Failed to delete product', 'Close', { duration: 3000 });
        }
      });
    }
  }

  downloadCSV(): void {
    const params = this.getCurrentFilterParams();
    this.productService.downloadCSVReport(params).subscribe({
      next: (blob) => {
        this.downloadFile(blob, 'products.csv');
      },
      error: (error) => {
        this.snackBar.open('Failed to download CSV report', 'Close', { duration: 3000 });
      }
    });
  }

  downloadXLSX(): void {
    const params = this.getCurrentFilterParams();
    this.productService.downloadXLSXReport(params).subscribe({
      next: (blob) => {
        this.downloadFile(blob, 'products.xlsx');
      },
      error: (error) => {
        this.snackBar.open('Failed to download Excel report', 'Close', { duration: 3000 });
      }
    });
  }

  private getCurrentFilterParams(): ProductQueryParams {
    return {
      search: this.searchControl.value || undefined,
      category: this.categoryControl.value || undefined,
      sortBy: this.sortControl.value || ProductSortBy.CREATED_DESC,
      minPrice: this.minPriceControl.value || undefined,
      maxPrice: this.maxPriceControl.value || undefined
    };
  }

  private downloadFile(blob: Blob, filename: string): void {
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    window.URL.revokeObjectURL(url);
  }
}