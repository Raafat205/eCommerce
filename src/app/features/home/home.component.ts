import { ToastrService } from 'ngx-toastr';
import { CartService } from './../../core/services/cart.service';
import { ProductsService } from './../../core/services/products.service';
import { CategoryService } from './../../core/services/category.service';
import { Component, OnInit } from '@angular/core';
import { ProductCardComponent } from "../../shared/components/product-card/product-card.component";
import { Product ,Category} from '../../core/models/api.interface';
import { CarouselModule,OwlOptions } from "ngx-owl-carousel-o";
import { Router } from '@angular/router';
import { WishlistService } from './../../core/services/wishlist.service';
import { ResponseWishList } from '../../core/models/wishlist.interface';

@Component({
  selector: 'app-home',
  imports: [ProductCardComponent, CarouselModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  constructor(
    private route:Router,
    private ProductsService:ProductsService,
    private CategoryService:CategoryService,
    private CartService:CartService,
    private ToastrService:ToastrService,
    private WishlistService:WishlistService
  ) { }

  products:Product[]=[];
  categories:Category[]=[];
  wishlistProductIds = new Set<string>();

  ngOnInit(): void {
    this.getAllProducts();
    this.getAllCategories();
    this.loadWishlist();
  }

  getAllProducts(){
    this.ProductsService.getAllProducts().subscribe({
      next:(res)=>{
        console.log(res);
        this.products=res.data;
      },
      error:(error)=>{
        console.log(error);
      }
    })
  }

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

  getCategoryProducts(CategoryId: string) {
    this.route.navigate(['/category-details', CategoryId]);
  }

  loadWishlist() {
    this.WishlistService.getWishList().subscribe({
      next: (res: ResponseWishList) => {
        this.wishlistProductIds = new Set(res.data.map((item) => item._id));
      },
      error: (err) => {
        console.error("Error fetching wishlist:", err);
        this.wishlistProductIds.clear();
      },
    });
  }

  toggleWishlist(productId: string) {
    if (this.wishlistProductIds.has(productId)) {
      this.WishlistService.removeProductToWishList(productId).subscribe(() => {
        this.loadWishlist();
      });
    } else {
      this.WishlistService.addProductToWishList(productId).subscribe(() => {
        this.loadWishlist();
      });
    }
  }

  isLoading=false;
  addToCart(productId:string){
    this.isLoading=true;
    this.CartService.addProductToCart(productId).subscribe({
      next:()=>{
        this.isLoading=false;
        this.ToastrService.success("Product added to cart successfully");
      },
      error:(err)=>{
        this.isLoading=false;
        this.ToastrService.error(err.message);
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
    dots: false,
    navSpeed: 700,
    navText: ['', ''],
    responsive: {
      0: { items: 1 },
      400: { items: 2 },
      740: { items: 4 },
      940: { items: 7 }
    },
    nav: true
  }


  sliderPhotos=["slider-image-1.jpeg","slider-image-2.jpeg","slider-image-3.jpeg"]
  customOptionsStatic: OwlOptions = {
    loop: true,
    autoplay: true,
    autoplayTimeout: 3000,
    autoplayHoverPause: true,
    mouseDrag: false,
    touchDrag: true,
    pullDrag: false,
    dots: false,
    navSpeed: 700,
    navText: ['', ''],
    responsive: {
      0: { items: 1 },
      400: { items: 1 },
      740: { items: 1 },
      940: { items: 1 }
    },
    nav: true
  }
}
