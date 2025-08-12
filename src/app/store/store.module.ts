import { viewrecipeComponent } from './viewRecipies.component';
import { homeComponent } from './home.component';
import { RouterModule } from '@angular/router';
import { BrowserModule } from '@angular/platform-browser';
import { StoreComponent } from './form.component';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RecipeCardComponent } from './recipe.component';
import { NavbarComponent } from './nav.component';
import { ThankComponent } from './thank.component';

@NgModule({
  imports: [RouterModule, FormsModule, CommonModule],
  declarations: [
    StoreComponent,
    homeComponent,
    viewrecipeComponent,
    RecipeCardComponent,
    NavbarComponent,
    ThankComponent,
  ], // Registeration & Launch
  exports: [StoreComponent, NavbarComponent, RecipeCardComponent], // sharing/exposing components across modules/injector
})
export class StoreModule {} // register & launch feature components or non-services
