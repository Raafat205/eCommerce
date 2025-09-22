import { ToastrService } from 'ngx-toastr';
import { CartService } from './../../core/services/cart.service';
import { WishlistService } from './../../core/services/wishlist.service';
import { ProductsService } from './../../core/services/products.service';
import { Component, OnInit, Pipe } from '@angular/core';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { TranslateModule } from '@ngx-translate/core';
import { Product } from '../../core/models/api.interface';
import { ReactiveFormsModule } from '@angular/forms';
import { FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import {
  ResponseWishList,
  Wishlist,
} from '../../core/models/wishlist.interface';
@Component({
  selector: 'app-product',
  imports: [ProductCardComponent, ReactiveFormsModule, TranslateModule],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css',
})
export class ProductComponent implements OnInit {
  products: Product[] = [];
  currentPage = 1;
  numberOfPages = 1;
  isLoading = false;
  wishlistProductIds = new Set<string>();
  constructor(
    private ProductsService: ProductsService,
    private WishlistService: WishlistService,
    private CartService: CartService,
    private ToastrService: ToastrService
  ) {}
  inputControl = new FormControl('');
  ngOnInit(): void {
    this.getAllProductsPages(1, '0');
    this.loadWishlist();
    this.inputControl.valueChanges
      .pipe(debounceTime(400), distinctUntilChanged())
      .subscribe((value) => {
        this.getAllProductsPages(1, value || '0');
      });
  }
  getAllProductsPages(page: number, value: string) {
    this.isLoading = true;
    this.ProductsService.getPriceFilteredProducts(
      page.toString(),
      value || ''
    ).subscribe({
      next: (res) => {
        this.products = res.data;
        this.currentPage = res.metadata?.currentPage ?? 1;
        this.numberOfPages = res.metadata?.numberOfPages ?? 1;
        this.isLoading = false;
      },
      error: () => (this.isLoading = false),
    });
  }
  goToPage(page: number) {
    if (page > 0 && page <= this.numberOfPages) {
      this.getAllProductsPages(page, this.inputControl.value || '');
    }
  }
  loadWishlist() {
    this.WishlistService.getWishList().subscribe({
      next: (res: ResponseWishList) => {
        this.wishlistProductIds = new Set(res.data.map((item) => item._id));
      },
      error: (err) => {
        console.error('Error fetching wishlist:', err);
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
