import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Recipe } from './recipe.model';

const PROTOCOL = 'http';
const PORT = 3500;

@Injectable({
  providedIn: 'root',
})
export class RestDataSource {
  baseUrl: string;
  auth_token?: string;

  constructor(private http: HttpClient) {
    this.baseUrl = `${PROTOCOL}://${location.hostname}:${PORT}`;
  }
  saveProduct(product: Recipe): Observable<Recipe> {
    return this.http.post<Recipe>(this.baseUrl + '/products', product);
  }

  getProducts(): Observable<any[]> {
    // console.log(this.baseUrl + 'products');
    return this.http.get<Recipe[]>(this.baseUrl + '/products');
  }
  // deleteProduct(id?: number): Observable<any[]> {
  //   return this.http.delete<Recipe[]>(this.baseUrl + 'products');

  // }

  deleteProduct(id?: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/products/${id}`);
  }
}
