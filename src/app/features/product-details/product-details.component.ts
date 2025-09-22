import { OwlOptions,CarouselModule  } from 'ngx-owl-carousel-o';
import { Component, OnInit } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { ProductsService } from '../../core/services/products.service';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../../core/models/api.interface';

@Component({
  selector: 'app-product-details',
  imports: [CarouselModule, TranslateModule],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent implements OnInit{
  constructor(private productsService:ProductsService,private route:ActivatedRoute){}

  product:Product | null = null;

  ngOnInit(): void {
    this.route.paramMap.subscribe(params=>{
      let id = params.get("id") || "";
      this.getProductDetails(id);
    })
  }

  getProductDetails(id:string){
    this.productsService.getProductById(id).subscribe({
      next:(res)=>{
        console.log(res);
        this.product = res.data;
      },error:(err)=>{
        console.log(err);
      }
    })
  }

    customOptions: OwlOptions = {
    loop: true,
    autoplay: true,
    autoplayTimeout: 3000,
    autoplayHoverPause: true,
    mouseDrag: false,
    touchDrag: true,
    pullDrag: false,
    dots: true,
    navSpeed: 700,
    navText: ['prev', 'next'],
    responsive: {
      0: {
        items: 1
      },
      400: {
        items: 1
      },
      740: {
        items: 1
      },
      940: {
        items: 1
      }
    },
    nav: false
  }
}
