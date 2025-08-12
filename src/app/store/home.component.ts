import { ProductRepository } from './../model/product_repository';
import { NgForm } from '@angular/forms';
import { Recipe } from '../model/recipe.model';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'home',
  templateUrl: 'home.component.html',
  styleUrls: ['home.component.css'],
})
export class homeComponent {
  //   filteredRecipes: any[] = [];
  //   recipes: Recipe[] = [];
  //   visible = false;
  //   categories: string[] = [
  //     'NorthIndia',
  //     'SouthIndia',
  //     'Chinese',
  //     'Maharashtrian',
  //   ];
  //   constructor(private repo: ProductRepository) {}
  //   ngOnInit() {
  //     // console.log(this.repo.getAllProducts());
  //     this.repo.getAllProducts().subscribe((data) => {
  //       this.recipes = data;
  //     });
  //   }

  //   filterByCategory(category: string) {
  //     this.filteredRecipes = this.recipes.filter(
  //       (recipe) => recipe.cuisine === category
  //     );
  //   }

  //   // save(form: NgForm) {}
  // }

  recipes: Recipe[] = [];
  filteredRecipes: Recipe[] = [];
  visible = false;

  categories = [
    { name: 'NorthIndia', image: 'assets/images/north-india.jpg' },
    { name: 'SouthIndia', image: 'assets/images/south-india.jpg' },
    { name: 'Chinese', image: 'assets/images/chinese.jpg' },
    { name: 'Maharashtrian', image: 'assets/images/maharashtrian.jpg' },
  ];

  constructor(private repo: ProductRepository, private router: Router) {}

  goToCategory(category: string) {
    this.filteredRecipes = this.recipes.filter(
      (recipe) => recipe.cuisine === category
    );
    this.router.navigate(['/view-recipe'], { queryParams: { category } });
  }
  ngOnInit(): void {
    this.repo.getAllProducts().subscribe((data) => {
      this.recipes = data;
    });
  }

  filterByCategory(category: string): void {
    this.filteredRecipes = this.recipes.filter(
      (recipe) => recipe.cuisine === category
    );
  }
}
