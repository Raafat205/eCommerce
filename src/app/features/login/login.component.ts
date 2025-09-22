import { AuthService } from './../../core/services/auth.service';
import { Component, ElementRef, ViewChild} from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserLogin } from '../../core/models/user.interface';
import { ToastrService } from 'ngx-toastr';
import { Router ,RouterLink} from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink, TranslateModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  constructor(private AuthService:AuthService,private toastr: ToastrService,private router:Router) { }
  loading:boolean=false;

  login(value: UserLogin) {
    this.loading=true;
    this.AuthService.login(value).subscribe({
      next: (res) => {
        this.loading=false;
        this.toastr.success("Logged In Successfully!", 'Success');
        console.log(res);
        localStorage.setItem('userToken',res.token)
        this.AuthService.decodeToken(res.token);
        this.router.navigate(['/home']);
      },
      error: (err) => {
        this.loading=false;
        this.toastr.error(err.error.message || 'Login failed. Please try again.', 'Error');
        console.log(err);
      }
    });
  }

  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.pattern(/^[A-Z][a-z0-9]{5,10}$/)]),
  });

  @ViewChild('InvalidInput')
  firstInvalidControl: ElementRef | null = null;
  
  handleSubmit() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
        if (this.firstInvalidControl) {
          this.firstInvalidControl.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      return;
    }
    const values = this.loginForm.value;
    this.login(values as UserLogin);
    console.log(this.loginForm.value);
  }

  get email() { return this.loginForm.get('email'); }
  get password() { return this.loginForm.get('password'); }
}

