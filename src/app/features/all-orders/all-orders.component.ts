import { Allorders, AllordersArray } from '../../core/models/allorders.interface';
import { Product } from '../../core/models/api.interface';
import { TokenService } from './../../core/auth/token.service';
import { AllordersService } from './../../core/services/allorders.service';
import { Component, inject, OnInit } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
@Component({
  selector: 'app-all-orders',
  imports: [TranslateModule],
  templateUrl: './all-orders.component.html',
  styleUrl: './all-orders.component.css'
})
export class AllOrdersComponent implements OnInit {
  AllordersService=inject(AllordersService)
  TokenService=inject(TokenService)

  orders!:AllordersArray

  ngOnInit(): void {
    console.log(this.TokenService.getUserId())
    this.getAllOrders(this.TokenService.getUserId()||" ")
  }


  getAllOrders(userId:string){
    this.AllordersService.getUserOrders(userId).subscribe({
      next: (res:AllordersArray) => {
        this.orders=res
        console.log(this.orders)
      },
      error: (err) => {
        console.error('Error fetching wishlist:', err);
      },
    });
  }
}
