import { Component, inject } from '@angular/core';
import { PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { CartService } from './../../core/services/cart.service';
import { WishlistService } from './../../core/services/wishlist.service';
import { ProductsService } from './../../core/services/products.service';
import {  OnInit } from '@angular/core';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { Product } from '../../core/models/api.interface';
import { ReactiveFormsModule } from '@angular/forms';
import { FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import {
  ResponseWishList,
} from '../../core/models/wishlist.interface';
import { TranslateModule } from '@ngx-translate/core';
@Component({
  selector: 'app-favorites',
  imports: [ProductCardComponent, TranslateModule],
  templateUrl: './favorites.component.html',
  styleUrl: './favorites.component.css'
})
export class FavoritesComponent  implements OnInit {
  products: Product[] = [];
  currentPage = 1;
  numberOfPages = 1;
  isLoading = false;
  wishlistProductIds = new Set<string>();
  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);
  constructor(
    private ProductsService: ProductsService,
    private WishlistService: WishlistService,
    private CartService: CartService,
    private ToastrService: ToastrService
  ) {}
  inputControl = new FormControl('');
  ngOnInit(): void {
    if (this.isBrowser) {
      this.loadWishlist();
    }
    this.inputControl.valueChanges
      .pipe(debounceTime(400), distinctUntilChanged())
      .subscribe((value) => {
      });
  }


  loadWishlist() {
    this.WishlistService.getWishList().subscribe({
      next: (res: ResponseWishList) => {
        this.products = res.data;
        this.wishlistProductIds = new Set(
          (res.data || []).map((p) => p._id)
        );
      },
      error: (err) => {
        console.error('Error fetching wishlist:', err);
      },
    });
  }
  toggleWishlist(productId: string) {
    if (this.wishlistProductIds.has(productId)) {
      this.WishlistService.removeProductToWishList(productId).subscribe({
        next: () => {
          this.wishlistProductIds.delete(productId);
          this.products = this.products.filter(p => p._id !== productId);
          this.ToastrService.success('Removed from favorites');
        },
        error: (err) => {
          this.ToastrService.error(err?.error?.message || 'Failed to remove from favorites');
        }
      });
    } else {
      this.WishlistService.addProductToWishList(productId).subscribe({
        next: () => {
          this.wishlistProductIds.add(productId);
          this.ToastrService.success('Added to favorites');
        },
        error: (err) => {
          this.ToastrService.error(err?.error?.message || 'Failed to add to favorites');
        }
      });
    }
  }
  addToCart(productId: string) {
    this.isLoading = true;
    this.CartService.addProductToCart(productId).subscribe({
      next: () => {
        this.isLoading = false;
        this.ToastrService.success('Product added to cart successfully');
      },
      error: (err) => {
        this.isLoading = false;
        this.ToastrService.error(err.message);
      },
    });
  }
}
