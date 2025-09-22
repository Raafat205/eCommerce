import { CartService } from './../../core/services/cart.service';
import { CategoryService } from './../../core/services/category.service';
import { Component, OnInit } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { ActivatedRoute } from '@angular/router';
import { Category, Product } from '../../core/models/api.interface';
import { ProductsService } from '../../core/services/products.service';
import { ToastrService } from 'ngx-toastr';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { WishlistService } from './../../core/services/wishlist.service';
import { ResponseWishList } from '../../core/models/wishlist.interface';

@Component({
  selector: 'app-category-details',
  imports: [ProductCardComponent, TranslateModule],
  templateUrl: './category-details.component.html',
  styleUrl: './category-details.component.css'
})
export class CategoryDetailsComponent implements OnInit{

  constructor(
    private CategoryService:CategoryService,
    private route:ActivatedRoute,
    private ProductsService:ProductsService,
    private ToastrService:ToastrService,
    private CartService:CartService,
    private WishlistService:WishlistService
  ){}

  category:Category | null = null;
  id:string | null = null;
  products:Product[]=[];
  wishlistProductIds = new Set<string>();

  ngOnInit(): void {
    this.route.paramMap.subscribe(params=>{
      this.id = params.get("id") || null;
      if(this.id){
        console.log(this.id);
        this.getCategoryDetails(this.id);
        this.getAllProducts(); 
      }
    });

    this.loadWishlist();
  }

  getCategoryDetails(id:string){
    this.CategoryService.getCategoryById(id).subscribe({
      next:(res)=>{
        console.log(res);
        this.category = res.data;
      },error:(err)=>{
        console.log(err);
      }
    })
  }

  getAllProducts(){
    if(this.id){
      this.ProductsService.getProductsByCategory(this.id).subscribe({
        next:(res)=>{
          console.log(res);
          this.products=res.data;
        },
        error:(error)=>{
          console.log(error);
        }
      })
    }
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
}
