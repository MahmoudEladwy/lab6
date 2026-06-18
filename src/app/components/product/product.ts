import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductsService } from '../../services/products.service';
import { ICategory } from '../../common/ICategory';
import { IProduct } from '../../common/IProduct';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product.html',
  styleUrls: ['./product.css']
})
export class ProductComponent implements OnInit {

  searchText: string = '';
  selectedCategory: string = '';

  CategoryList: ICategory[] = [];
  ProductList: IProduct[] = [];

  constructor(private productsService: ProductsService, private router: Router) {}

  ngOnInit() {
    this.productsService.getAllProducts().subscribe(products => {
      this.ProductList = products;
    });
    this.productsService.getCategories().subscribe(cats => {
      this.CategoryList = cats;
    });
  }

  buyProduct(product: IProduct) {
    if (product.Quantity > 0) {
      product.Quantity--;
    }
  }

  showDetails(productId: number) {
    this.router.navigate(['/products', productId]);
  }

  get filteredProducts() {
    return this.ProductList.filter(product => {
      const matchName =
        product.Name.toLowerCase()
          .includes(this.searchText.toLowerCase());

      const matchCategory =
        this.selectedCategory === '' ||
        product.Category === this.selectedCategory;

      return matchName && matchCategory;
    });
  }
}
