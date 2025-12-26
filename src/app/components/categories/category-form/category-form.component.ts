import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CategoryService } from '../../../services/category.service';
import { Category } from '../../../models/category.model';

@Component({
  selector: 'app-category-form',
  templateUrl: './category-form.component.html',
  styleUrls: ['./category-form.component.scss']
})
export class CategoryFormComponent {
  categoryForm: FormGroup;
  loading = false;
  isEdit = false;

  constructor(
    private fb: FormBuilder,
    private categoryService: CategoryService,
    private snackBar: MatSnackBar,
    private dialogRef: MatDialogRef<CategoryFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Category
  ) {
    this.isEdit = !!data;
    this.categoryForm = this.fb.group({
      name: [data?.name || '', [Validators.required, Validators.maxLength(255)]]
    });
  }

  onSubmit(): void {
    if (this.categoryForm.valid) {
      this.loading = true;
      const formData = this.categoryForm.value;

      const operation = this.isEdit
        ? this.categoryService.update(this.data.id, formData)
        : this.categoryService.create(formData);

      operation.subscribe({
        next: (category) => {
          this.loading = false;
          const message = this.isEdit ? 'Category updated successfully' : 'Category created successfully';
          this.snackBar.open(message, 'Close', { duration: 3000 });
          this.dialogRef.close(category);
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