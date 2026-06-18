import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { IProduct } from '../common/IProduct';
import { ICategory } from '../common/ICategory';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  private apiUrl = 'https://dummyjson.com/products';

  constructor(private http: HttpClient) {}

  getAllProducts(): Observable<IProduct[]> {
    return this.http.get<any>(`${this.apiUrl}?limit=0`).pipe(
      map(res => res.products.map((p: any) => this.mapProduct(p)))
    );
  }

  getProductByID(prodID: number): Observable<IProduct> {
    return this.http.get<any>(`${this.apiUrl}/${prodID}`).pipe(
      map(p => this.mapProduct(p))
    );
  }

    getCategories(): Observable<ICategory[]> {
      return this.http.get<any[]>(`${this.apiUrl}/categories`).pipe(
        map(cats => cats.map((c: any, index: number) => ({
          ID: index + 1,
          Name: c.name,
          Slug: c.slug
        })))
      );
    }

  searchProducts(query: string): Observable<IProduct[]> {
    return this.http.get<any>(`${this.apiUrl}/search?q=${query}`).pipe(
      map(res => res.products.map((p: any) => this.mapProduct(p)))
    );
  }

  private mapProduct(p: any): IProduct {
    return {
      ID: p.id,
      Name: p.title,
      Quantity: p.stock,
      Price: p.price,
      Description: p.description,
      Img: p.thumbnail,
      Category: p.category
    };
  }
}
