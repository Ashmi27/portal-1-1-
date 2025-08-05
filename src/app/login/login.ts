import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, HttpClientModule, CommonModule ],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  public userId: string = '';
  public password: string = '';
  public errorMessage: string = '';

  constructor(private http: HttpClient, private router: Router) {}

  public onLogin() {
    this.errorMessage = '';

    const payload = {
      VendorId: this.userId,
      VendorPassword: this.password
    };

    this.http.post<any>('http://localhost:3000/api/login', payload).subscribe({
      next: (res) => {
        if (res.success) {
          localStorage.setItem('vendorId', this.userId)
          this.router.navigate(['/home']);
        } else {
          this.errorMessage = 'Wrong credentials';
        }
      },
      error: () => {
        this.errorMessage = 'Wrong credentials Error!';
      }
    });
  }
}


