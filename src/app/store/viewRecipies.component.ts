import { Component, OnInit } from '@angular/core';
import { ProductRepository } from '../model/product_repository';
import { Recipe } from '../model/recipe.model';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'view-recipe',
  templateUrl: 'viewRecipies.component.html',
})
export class viewrecipeComponent {
  recipes: Recipe[] = [];
  constructor(private repo: ProductRepository, private route: ActivatedRoute) {
    this.route.queryParams.subscribe((c) => {
      const category = c['category'];

      this.repo.getAllProducts().subscribe((data) => {
        this.recipes = category
          ? data.filter((recipes) => recipes.cuisine == category)
          : data;
      });
    });
  }
  // ngOnInit() {
  //   console.log(this.repo.getAllProducts());
  //   this.repo.getAllProducts().subscribe((data) => {
  //     this.recipes = data;
  //   });
  // }
}
