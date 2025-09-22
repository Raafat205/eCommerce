

import { Component, EventEmitter, inject, input, Input, OnInit, Output, Pipe } from '@angular/core';
import { Product } from '../../../core/models/api.interface';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-product-card',
  imports: [RouterLink],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css'
})
export class ProductCardComponent{

  

  @Input()
  isLoved !:boolean;
  @Input()
  product!:Product;

  @Output()
  addToCart=new EventEmitter<string>();
  @Output()
  addToWishList=new EventEmitter<string>();
  

  onAddToCart(){
    this.addToCart.emit(this.product._id);
  }
  onAddToWishList(){
    this.addToWishList.emit(this.product._id);
  }
}
