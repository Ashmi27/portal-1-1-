
// import { Component, OnInit } from '@angular/core';
// import { HttpClient, HttpClientModule } from '@angular/common/http';
// import { CommonModule } from '@angular/common';

// @Component({
//   selector: 'app-profile',
//   standalone: true,
//   imports: [CommonModule, HttpClientModule],
//   templateUrl: './profile.html',
//   styleUrls: ['./profile.css']
// })
// export class ProfileView implements OnInit {
//   vendorId: string = '';
//   vendorName: string = '';
//   accountGroup: string = '';
//   countryCode: string = '';
//   city: string = '';
//   postalCode: string = '';
//   errorMessage: string = '';

//   constructor(private http: HttpClient) {}

//   ngOnInit(): void {
//     const vendorId = '0000100000'; // You can make this dynamic if needed
//     const url = `http://localhost:3000/api/profile?vendorId=${vendorId}`;

//     this.http.get<any>(url).subscribe({
//       next: (data) => {
//         const d = data?.d;
//         this.vendorId = d?.VendorId || '';
//         this.vendorName = d?.VendorName || '';
//         this.accountGroup = d?.AccountGroup || '';
//         this.countryCode = d?.CountryCode || '';
//         this.city = d?.City || '';
//         this.postalCode = d?.PostalCode || '';
//       },
//       error: () => {
//         this.errorMessage = 'Failed to load profile data';
//       }
//     });
//   }
// }

import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { NgIf } from '@angular/common';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  standalone: true,
  templateUrl: './profile.html',
  styleUrls: ['./profile.css'],
  imports: [CommonModule, HttpClientModule, NgIf]
})
export class ProfileView implements OnInit {
  vendorId = '';
  vendorName = '';
  accountGroup = '';
  countryCode = '';
  city = '';
  postalCode = '';
  errorMessage = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    const storedId = localStorage.getItem('vendorId');
    if (storedId) {
      this.http.get<any>(`http://localhost:3000/api/profile/${storedId}`).subscribe({
        next: (data) => {
          this.vendorId = data.VendorId;
          this.vendorName = data.VendorName;
          this.accountGroup = data.AccountGroup;
          this.countryCode = data.CountryCode;
          this.city = data.City;
          this.postalCode = data.PostalCode;
        },
        error: () => {
          this.errorMessage = 'Failed to load profile data.';
        }
      });
    } else {
      this.errorMessage = 'No vendor ID found in storage.';
    }
  }
  // Back button method
  goBack() {
    window.history.back();
  }

}
