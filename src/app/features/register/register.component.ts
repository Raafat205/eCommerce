import { AuthService } from './../../core/services/auth.service';
import { Component, ElementRef, ViewChild, viewChild } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserSignUp } from '../../core/models/user.interface';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, TranslateModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

  constructor(private AuthService:AuthService,private toastr: ToastrService,private router:Router) { }
  loading:boolean=false;
  register(value: UserSignUp) {
    this.loading=true;
    this.AuthService.register(value).subscribe({
      next: (res) => {
        this.loading=false;
        this.toastr.success('Registration successful!', 'Success');
        localStorage.setItem('userToken',res.token)
        this.AuthService.decodeToken(res.token);
        console.log(res);
        this.router.navigate(['/home']);
      },
      error: (err) => {
        this.loading=false;
        this.toastr.error(err.error.message || 'Registration failed. Please try again.', 'Error');
        console.log(err);
      }
    });
  }

  registerForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    name: new FormControl('', [Validators.required, Validators.minLength(3), Validators.maxLength(15)]),
    password: new FormControl('', [Validators.required, Validators.pattern(/^[A-Z][a-z0-9]{5,10}$/)]),
    rePassword: new FormControl('', [Validators.required]),
    phone: new FormControl('', [Validators.required, Validators.pattern(/^01[0125][0-9]{8}$/)])
  }, { validators: this.matchPassword });

  @ViewChild('InvalidInput')
  firstInvalidControl: ElementRef | null = null;
  
  handleSubmit() {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
        if (this.firstInvalidControl) {
          this.firstInvalidControl.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      return;
    }
    const values = this.registerForm.value;
    this.register(values as UserSignUp);
    console.log(this.registerForm.value);
  }

  matchPassword(control: AbstractControl) {
    const password = control.get('password')?.value;
    const rePassword = control.get('rePassword')?.value;
    return password === rePassword ? null : { notMatching: true };
  }

  get email() { return this.registerForm.get('email'); }
  get name() { return this.registerForm.get('name'); } 
  get password() { return this.registerForm.get('password'); }
  get rePassword() { return this.registerForm.get('rePassword'); }
  get phone() { return this.registerForm.get('phone'); }
}

