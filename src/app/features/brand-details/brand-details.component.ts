import { CartService } from './../../core/services/cart.service';
import { BrandService } from './../../core/services/brand.service';
import { Component, OnInit } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { ActivatedRoute } from '@angular/router';
import { Brand, Product } from '../../core/models/api.interface';
import { ProductsService } from '../../core/services/products.service';
import { ToastrService } from 'ngx-toastr';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { WishlistService } from './../../core/services/wishlist.service';
import { ResponseWishList } from '../../core/models/wishlist.interface';

@Component({
  selector: 'app-brand-details',
  imports: [ProductCardComponent, TranslateModule],
  templateUrl: './brand-details.component.html',
  styleUrl: './brand-details.component.css'
})
export class BrandDetailsComponent implements OnInit{

  constructor(
    private BrandsService:BrandService,
    private route:ActivatedRoute,
    private ProductsService:ProductsService,
    private ToastrService:ToastrService,
    private CartService:CartService,
    private WishlistService:WishlistService
  ){}

  brand:Brand | null = null;
  id:string | null = null;

  products:Product[]=[];
  wishlistProductIds = new Set<string>();

  isLoading=false;

  ngOnInit(): void {
    this.route.paramMap.subscribe(params=>{
      this.id = params.get("id") || "";
      this.getBrandDetails(this.id);
      this.getAllProducts(); 
    });

    this.loadWishlist();
  }

  getBrandDetails(id:string){
    this.BrandsService.getBrandById(id).subscribe({
      next:(res)=>{
        console.log(res);
        this.brand = res.data;
      },
      error:(err)=>{
        console.log(err);
      }
    })
  }

  getAllProducts(){
    if(this.id){
      this.ProductsService.getProductsByBrand(this.id).subscribe({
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
