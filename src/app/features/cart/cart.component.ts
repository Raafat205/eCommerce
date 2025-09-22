import { ShippingAddress } from './../../core/models/payment.interface';
import { CartResponse } from './../../core/models/cart.interface';
import { Component, inject, OnInit } from '@angular/core';
import { CartService } from '../../core/services/cart.service';
import { ToastrService } from 'ngx-toastr';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PaymentService } from '../../core/services/payment.service';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-cart',
  imports: [ReactiveFormsModule, TranslateModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent implements OnInit {
  private cartService=inject(CartService);
  private toaster=inject(ToastrService);
  private payment=inject(PaymentService);
  isLoading=false;
  btnLoading=false;
  cash=false;
  ngOnInit(): void {
    this.getCart();
  }

  cartData:CartResponse|null=null;

  addressForm = new FormGroup({
    details: new FormControl('', [Validators.required ,Validators.minLength(10)]),
    phone: new FormControl('', [Validators.required, Validators.pattern(/^01[0125][0-9]{8}$/)]),
    city: new FormControl('', [Validators.required ,Validators.minLength(3)]),
  });

  get details() {
    return this.addressForm.get('details');
  }
  get phone() {
    return this.addressForm.get('phone');
  }
  get city() {
    return this.addressForm.get('city');
  }

  getCart(){
    this.isLoading=true;
    this.cartService.getUserCart().subscribe({
      next:(response)=>{
        this.cartData=response;
        this.isLoading=false;
        console.log(this.cartData);
      },
      error:(err)=>{
        this.isLoading=false;
        this.toaster.error(err.message);
      }
    })
  }

  removeItem(productId:string){
    this.isLoading=true;
    this.cartService.removeProductFromCart(productId).subscribe({
      next:(response)=>{
        this.cartData=response;
        this.isLoading=false;
        this.toaster.success("Product removed from cart successfully");
      },
      error:(err)=>{
        this.isLoading=false;
        this.toaster.error(err.message);
      }
    })
  }

  updateQuantity(productId:string, count:number){
    this.isLoading=true;
    if(count<1){
      this.toaster.error("Quantity cannot be less than 1");
      this.isLoading=false;
      return;
    }
    this.cartService.updateProductQuantity(productId, count).subscribe({
      next:(response)=>{
        this.cartData=response;
        this.isLoading=false;
        this.toaster.success("Product quantity updated successfully");
      },
      error:(err)=>{
        this.isLoading=false;
        this.toaster.error(err.message);
      }
    })
  }

  clearCart(){
    this.isLoading=true;
    this.cartService.clearUserCart().subscribe({
      next:(response)=>{
        this.cartData=response;
        this.isLoading=false;
        this.toaster.success("Cart cleared successfully");
      },
      error:(err)=>{
        this.isLoading=false;
        this.toaster.error(err.message);
      }
    })
  }

  payCash(CartId:string,shippingAddress:ShippingAddress){
    this.payment.cashOnDelivery(CartId,shippingAddress).subscribe({
      next:(response)=>{
        console.log(response);
        this.btnLoading=false;
        this.toaster.success("Ordered successfully");
        this.clearCart()
        this.showModal()
      },
      error:(err)=>{
        this.btnLoading=false;
        this.toaster.error(err.message);
      }
    })
  }

  payOnline(CartId:string,shippingAddress:ShippingAddress){
        this.payment.onlinePayment(CartId,shippingAddress).subscribe({
      next:(response)=>{
        console.log(response);
        window.location.href=response.session.url;
        if(response.session.cancel_url)
          return;
        else{
        this.btnLoading=false;
        this.toaster.success("Paid successfully");
        this.clearCart()
        this.showModal()
        }
      },
      error:(err)=>{
        this.btnLoading=false;
        this.toaster.error(err.message);
      }
    })
  }

  handleSubmit(){
    this.btnLoading=true;
    if(this.addressForm.invalid){
      this.addressForm.markAllAsTouched();
      this.btnLoading=false;
      this.toaster.error("Please fill all the fields");
      return;
    }
    if (this.cartData?.cartId) {
      if(this.cash)
      this.payCash(this.cartData.cartId, this.addressForm.value as ShippingAddress);
    else
      this.payOnline(this.cartData.cartId, this.addressForm.value as ShippingAddress);
    }
  }

  modalHide=true;
  showModal(){
  this.modalHide = !this.modalHide;
  if(this.modalHide)
    this.addressForm.reset();
  }
}
