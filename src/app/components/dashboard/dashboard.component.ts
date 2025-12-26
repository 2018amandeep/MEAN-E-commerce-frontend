import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { CategoryService } from '../../services/category.service';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  currentUser: User | null = null;
  totalProducts = 0;
  totalCategories = 0;
  loading = true;

  constructor(
    private productService: ProductService,
    private categoryService: CategoryService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    this.loadDashboardData();
  }

  private loadDashboardData(): void {
    this.loading = true;
    
    // Load products count
    this.productService.getAll({ page: 1, limit: 1 }).subscribe({
      next: (response) => {
        this.totalProducts = response.total;
        this.checkLoadingComplete();
      },
      error: () => this.checkLoadingComplete()
    });

    // Load categories count
    this.categoryService.getAll().subscribe({
      next: (categories) => {
        this.totalCategories = categories.length;
        this.checkLoadingComplete();
      },
      error: () => this.checkLoadingComplete()
    });
  }

  private checkLoadingComplete(): void {
    // Simple way to check if both requests are done
    setTimeout(() => {
      this.loading = false;
    }, 500);
  }
}