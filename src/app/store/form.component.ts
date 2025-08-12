import { Recipe } from '../model/recipe.model';
import { NgForm } from '@angular/forms';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ProductRepository } from '../model/product_repository';

@Component({
  selector: 'store',
  templateUrl: 'form.component.html',
  styleUrls: ['form.component.css'],
})
export class StoreComponent {
  product: Recipe = new Recipe();
  constructor(private repository: ProductRepository, private router: Router) {}
  save(form: NgForm) {
    this.repository.saveProduct(this.product);
    this.router.navigate(['/thank']);
  }
}
