import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
    {path: '', redirectTo: 'home', pathMatch: 'full'},

    {path:"home",canActivate:[authGuard],loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent)},
    {path:"product",canActivate:[authGuard],loadComponent: () => import('./features/product/product.component').then(m => m.ProductComponent)},
    {path:"cart",canActivate:[authGuard],loadComponent: () => import('./features/cart/cart.component').then(m => m.CartComponent)},
    {path:"allorders",canActivate:[authGuard],loadComponent: () => import('./features/all-orders/all-orders.component').then(m => m.AllOrdersComponent)},
    {path:"brands",canActivate:[authGuard],loadComponent: () => import('./features/brands/brands.component').then(m => m.BrandsComponent)},
    {path:"categories",canActivate:[authGuard],loadComponent: () => import('./features/categories/categories.component').then(m => m.CategoriesComponent)},
    {path:"favorites",canActivate:[authGuard],loadComponent: () => import('./features/favorites/favorites.component').then(m => m.FavoritesComponent)},
    
    {path:"login",loadComponent: () => import('./features/login/login.component').then(m => m.LoginComponent)},
    {path:"reset-password",loadComponent: () => import('./features/reset-password/reset-password.component').then(m => m.ResetPasswordComponent)},
    {path:"register",loadComponent: () => import('./features/register/register.component').then(m => m.RegisterComponent)},
    
    {path:"product-details/:id/:title",canActivate:[authGuard],loadComponent: () => import('./features/product-details/product-details.component').then(m => m.ProductDetailsComponent)},
    {path:"category-details/:id",canActivate:[authGuard],loadComponent: () => import('./features/category-details/category-details.component').then(m => m.CategoryDetailsComponent)},
    {path:"brand-details/:id",canActivate:[authGuard],loadComponent: () => import('./features/brand-details/brand-details.component').then(m => m.BrandDetailsComponent)},
    
    {path:"**",loadComponent: () => import('./features/not-found/not-found.component').then(m => m.NotFoundComponent)},
];
