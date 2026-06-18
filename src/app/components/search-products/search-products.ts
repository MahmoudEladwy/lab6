import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ProductsService } from '../../services/products.service';
import { IProduct } from '../../common/IProduct';

@Component({
  selector: 'app-search-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h1>Search Products</h1>
    <div class="search-box">
      <input type="text" placeholder="Search product..." [(ngModel)]="searchQuery" />
      <button (click)="search()">Search</button>
    </div>

    <div *ngIf="loading">Loading...</div>

    <div class="products-container">
      <div class="card" *ngFor="let product of results">
        <img [src]="product.Img" alt="{{ product.Name }}" />
        <h3>{{ product.Name }}</h3>
        <p>{{ product.Description }}</p>
        <p><strong>Price:</strong> {{ product.Price | currency:'USD' }}</p>
        <p><strong>Stock:</strong> {{ product.Quantity }}</p>
        <p><strong>Category:</strong> {{ product.Category }}</p>
      </div>
    </div>

    <div *ngIf="!loading && results.length === 0 && searched">
      <p>No products found.</p>
    </div>
  `,
  styles: [`
    .search-box { display: flex; gap: 10px; margin-bottom: 20px; }
    input { flex: 1; padding: 10px; }
    button { padding: 10px 20px; background: #007bff; color: white; border: none; border-radius: 4px; cursor: pointer; }
    .products-container { display: flex; flex-wrap: wrap; gap: 20px; }
    .card { width: 250px; border: 1px solid #ddd; padding: 15px; border-radius: 10px; box-shadow: 0 2px 8px rgba(0,0,0,.1); }
    .card img { width: 100%; height: 200px; object-fit: cover; }
  `]
})
export class SearchProductsComponent {
  searchQuery: string = '';
  results: IProduct[] = [];
  loading = false;
  searched = false;

  constructor(private productsService: ProductsService) {}

  search() {
    if (!this.searchQuery.trim()) return;
    this.loading = true;
    this.searched = true;
    this.productsService.searchProducts(this.searchQuery.trim()).subscribe({
      next: (products) => {
        this.results = products;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }
}
