import { Router } from '@angular/router';
import { Brand } from '../../core/models/api.interface';
import { BrandService } from './../../core/services/brand.service';
import { Component, inject, OnInit } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID, Inject } from '@angular/core';

@Component({
  selector: 'app-brands',
  imports: [TranslateModule],
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.css'
})
export class BrandsComponent implements OnInit {
 private BrandService = inject(BrandService);
 private route = inject(Router);

 brands: Brand[] = [];
 currentPage = 1;
 numberOfPages = 1;
 isLoading = false;
dir: 'ltr' | 'rtl' = 'ltr';

 getAllBrandsPages(page: number) {
    this.isLoading = true;
    this.BrandService.getAllBrandsPages(page).subscribe({
      next: (res) => {
        console.log(res);
        this.brands = res.data;
        this.currentPage = res.metadata.currentPage;
        this.numberOfPages = res.metadata.numberOfPages;
        this.isLoading = false;
      },
      error: (error) => {
        console.log(error);
        this.isLoading = false;
      }
    })
  }

  goToPage(page: number) {
    if (page > 0 && page <= this.numberOfPages) {
      this.getAllBrandsPages(page);
    }
  }

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit(): void {
    this.getAllBrandsPages(this.currentPage);
    if (isPlatformBrowser(this.platformId)) {
      const lang = localStorage.getItem('lang');
      this.dir = lang === 'ar' ? 'rtl' : 'ltr';
    }
  }

  getBrandProducts(brandId: string) {
    this.route.navigate(['/brand-details', brandId]);
  }
}
