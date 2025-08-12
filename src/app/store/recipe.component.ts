// import { Component, OnInit } from '@angular/core';

// @Component({
//   selector: 'recipe',
//   templateUrl: 'recipe.component.html',
// })
// export class RecipeComponent implements OnInit {
//   constructor() {}

//   ngOnInit() {}
// }

import { Component, Input } from '@angular/core';
import { Recipe } from '../model/recipe.model';
import { ProductRepository } from '../model/product_repository';

@Component({
  selector: 'app-recipe-card',
  templateUrl: 'recipe.component.html',
  styleUrls: ['recipe.component.css'],
})
export class RecipeCardComponent {
  @Input() recipe!: Recipe;
  public seeMore = false;
  constructor(private repository: ProductRepository) {}

  update() {
    this.seeMore = !this.seeMore;
  }

  // deleteProduct(id?: number) {
  //   this.repository.deleteProduct(id);
  // }
}
