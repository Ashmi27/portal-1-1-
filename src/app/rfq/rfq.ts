// import { Component, OnInit } from '@angular/core';
// import { HttpClient, HttpClientModule } from '@angular/common/http';
// import { CommonModule } from '@angular/common';

// @Component({
//   selector: 'app-rfq',
//   standalone: true,
//   imports: [CommonModule, HttpClientModule],
//   templateUrl: './rfq.html',
//   styleUrls: ['./rfq.css']
// })
// export class RFQComponent implements OnInit {
//   rfqData: {
//     RfqNumber: string;
//     VendorId: string;
//     VendorName: string;
//     ProductId: string;
//     ProDescription: string;
//     Quantity: string;
//     Location: string;
//     CreatedOn: string;
//     CreatedBy: string;
//     DeliveryDate: string;
//   } | null = null;

//   errorMessage: string = '';

//   constructor(private http: HttpClient) {}

//   ngOnInit(): void {
//   const vendorId = localStorage.getItem('vendorId') || '100000'; // fallback for testing

//   const url = `http://localhost:3000/api/rfq/${vendorId}`;
//   this.http.get<any>(url).subscribe({
//     next: (res) => {
//       const data = res?.d;

//       if (data) {
//         // Convert SAP OData date strings to JavaScript Date objects
//         const parseODataDate = (odataDate: string) => {
//           const match = /\/Date\((\d+)\)\//.exec(odataDate);
//           return match ? new Date(parseInt(match[1], 10)) : null;
//         };

//         data.CreatedOn = parseODataDate(data.CreatedOn);
//         data.DeliveryDate = parseODataDate(data.DeliveryDate);

//         this.rfqData = data;
//       }
//     },
//     error: () => {
//       this.errorMessage = 'Failed to fetch RFQ data.';
//     }
//   });
// }
// }

// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { HttpClient, HttpClientModule } from '@angular/common/http';

// @Component({
//   selector: 'app-rfq',
//   standalone: true,
//   imports: [CommonModule, HttpClientModule],
//   templateUrl: './rfq.html',
//   styleUrls: ['./rfq.css']
// })
// export class RFQComponent implements OnInit {
//   rfqData: any = null;
//   errorMessage: string = '';
//   // rfqData: any[] = [];
//   // errorMessage = '';

//   constructor(private http: HttpClient) {}

//   ngOnInit(): void {
//     const vendorId = localStorage.getItem('vendorId');
//     if (!vendorId) {
//       this.errorMessage = 'Vendor ID not found in localStorage';
//       return;
//     }

//     this.http.get<any>(`http://localhost:3000/api/rfq/${vendorId}`).subscribe({
//       next: (res) => {
//         this.rfqData = {
//           ...res,
//           CreatedOn: this.parseSAPDate(res.CreatedOn),
//           DeliveryDate: this.parseSAPDate(res.DeliveryDate)
//         };
//       },
//       error: () => {
//         this.errorMessage = 'Failed to fetch RFQ data';
//       }
//     });
//   }

//   parseSAPDate(sapDate: string): string {
//     const match = sapDate.match(/\/Date\((\d+)\)\//);
//     return match ? new Date(parseInt(match[1], 10)).toLocaleDateString() : sapDate;
//   }
// }

// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { HttpClient, HttpClientModule } from '@angular/common/http';

// @Component({
//   selector: 'app-rfq',
//   standalone: true,
//   imports: [CommonModule, HttpClientModule],
//   templateUrl: './rfq.html',
//   styleUrls: ['./rfq.css']
// })
// export class RFQComponent implements OnInit {
//   rfqData: any[] = []; // ✅ Make this an array
//   errorMessage: string = '';

//   constructor(private http: HttpClient) {}

//   ngOnInit(): void {
//     const vendorId = localStorage.getItem('vendorId');
//     if (!vendorId) {
//       this.errorMessage = 'Vendor ID not found in localStorage';
//       return;
//     }

//     this.http.get<any[]>(`http://localhost:3000/api/rfq/${vendorId}`).subscribe({
//       next: (res) => {
//         // ✅ Parse dates for each item
//         this.rfqData = res.map(item => ({
//           ...item,
//           CreatedOn: this.parseSAPDate(item.CreatedOn),
//           DeliveryDate: this.parseSAPDate(item.DeliveryDate)
//         }));
//       },
//       error: () => {
//         this.errorMessage = 'Failed to fetch RFQ data';
//       }
//     });
//   }

//   parseSAPDate(sapDate: string): string {
//     const match = sapDate?.match(/\/Date\((\d+)\)\//);
//     return match ? new Date(+match[1]).toLocaleDateString('en-GB') : sapDate;
//   }
// }

import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule,  } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-rfq',
  templateUrl: './rfq.html',
  imports: [CommonModule, HttpClientModule],
  styleUrls: ['./rfq.css']
})
export class RFQComponent implements OnInit {
  rfqData: any[] = [];
  errorMessage: string = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    const vendorId = localStorage.getItem('vendorId');

    if (vendorId) {
      this.http.get<any[]>(`http://localhost:3000/api/rfq/${vendorId}`).subscribe({
        next: (data) => {
          this.rfqData = data.map(rfq => ({
            ...rfq,
            RfqCreatedOn: this.parseSAPDate(rfq.RfqCreatedOn)
          }));
        },
        error: (error) => {
          this.errorMessage = 'Failed to fetch RFQ data';
          console.error(error);
        }
      });
    } else {
      this.errorMessage = 'Vendor ID not found in local storage';
    }
  }

  parseSAPDate(sapDate: string): string {
    const timestamp = parseInt(sapDate.replace(/[^\d]/g, ''), 10);
    return new Date(timestamp).toLocaleDateString();
  }
}
