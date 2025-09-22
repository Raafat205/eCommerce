import { Router } from '@angular/router';
import { Category } from '../../core/models/api.interface';
import { CategoryService } from './../../core/services/category.service';
import { Component, inject } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { SearchPipe } from '../../shared/pipes/search-pipe';
import { ReactiveFormsModule,FormControl } from '@angular/forms';

@Component({
  selector: 'app-categories',
  imports: [SearchPipe,ReactiveFormsModule, TranslateModule],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.css'
})
export class CategoriesComponent {
 private CategoryService = inject(CategoryService);
private route =inject(Router)
categories:Category[]=[]

searchControl=new FormControl("")

getAllCategories(){
    this.CategoryService.getAllCategories().subscribe({
      next:(res)=>{
        console.log(res);
        this.categories=res.data;
      },
      error:(error)=>{
        console.log(error);
      }
    })
  }
  ngOnInit(): void {
    this.getAllCategories()
  }

getCategoryProducts(CategoryId: string) {
  this.route.navigate(['/category-details', CategoryId]);
}

}
