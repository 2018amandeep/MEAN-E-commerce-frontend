import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ProductService } from '../../../services/product.service';
import { CategoryService } from '../../../services/category.service';
import { Product } from '../../../models/product.model';
import { Category } from '../../../models/category.model';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit {
  productForm: FormGroup;
  categories: Category[] = [];
  loading = false;
  isEdit = false;

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private categoryService: CategoryService,
    private snackBar: MatSnackBar,
    private dialogRef: MatDialogRef<ProductFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Product
  ) {
    this.isEdit = !!data;
    this.productForm = this.fb.group({
      name: [data?.name || '', [Validators.required, Validators.maxLength(255)]],
      image: [data?.image || ''],
      price: [data?.price || '', [Validators.required, Validators.min(0.01)]],
      categoryId: [data?.categoryId || '', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadCategories();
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

  onSubmit(): void {
    if (this.productForm.valid) {
      this.loading = true;
      const formData = this.productForm.value;

      const operation = this.isEdit
        ? this.productService.update(this.data.id, formData)
        : this.productService.create(formData);

      operation.subscribe({
        next: (product) => {
          this.loading = false;
          const message = this.isEdit ? 'Product updated successfully' : 'Product created successfully';
          this.snackBar.open(message, 'Close', { duration: 3000 });
          this.dialogRef.close(product);
        },
        error: (error) => {
          this.loading = false;
          this.snackBar.open(error.error?.message || 'Operation failed', 'Close', { duration: 3000 });
        }
      });
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}