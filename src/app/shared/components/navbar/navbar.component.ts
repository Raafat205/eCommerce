import { AuthService } from './../../../core/services/auth.service';
import { Component, OnInit, inject } from '@angular/core';
import { FlowbiteService } from '../../../core/services/flowbite.service';
import { initFlowbite } from 'flowbite';
import { RouterLink } from "@angular/router";
import { RouterLinkActive } from "@angular/router";
import { TranslateModule } from '@ngx-translate/core';
import { LanguageService } from '../../../core/services/language.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, TranslateModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
   constructor(private flowbiteService: FlowbiteService,private AuthService:AuthService) {}
   LanguageService=inject(LanguageService)

   Pages : {name: string, link: string}[] = [
    {name: 'NAV.HOME' as any, link: 'home'},
    {name: 'NAV.CART' as any, link: 'cart'},
    {name: 'NAV.PRODUCTS' as any, link: 'product'},
    {name: 'NAV.CATEGORIES' as any, link: 'categories'},
    {name: 'NAV.BRANDS' as any, link: 'brands'}
   ];

    AuthPages : {name: string, link: string}[] = [  
    {name: 'NAV.LOGIN' as any, link: 'login'},
    {name: 'NAV.REGISTER' as any, link: 'register'},
    ];

    isLoggedIn:boolean=false;

  ngOnInit(): void {
    this.flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });

    this.AuthService.userData?.subscribe({
      next: (res) => {
        if(res)
        this.isLoggedIn= true ;
        console.log(res);
      }
    });
  }

  logout(){
    this.AuthService.logout();
    this.isLoggedIn=false;
  }

}
