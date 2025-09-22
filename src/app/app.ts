import { AuthService } from './core/services/auth.service';
import { Component, inject, PLATFORM_ID } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from "./shared/components/navbar/navbar.component";
import { FooterComponent } from "./shared/components/footer/footer.component";
import { isPlatformBrowser } from '@angular/common';
import { GlobalLoaderComponent } from "./shared/components/global-loader/global-loader.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent, FooterComponent, GlobalLoaderComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'eCommerce';
  private platformId = inject(PLATFORM_ID);
  private AuthService= inject (AuthService);
  ngOnInit(): void {
    if(isPlatformBrowser(this.platformId)){
    localStorage.getItem('userToken');
    if(localStorage.getItem('userToken')){
      this.AuthService.decodeToken(localStorage.getItem('userToken')!);
    }
  }
  }
}
