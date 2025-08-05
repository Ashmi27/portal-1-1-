// import { Component, OnInit } from '@angular/core';
// import { HttpClient, HttpClientModule } from '@angular/common/http';
// import { CommonModule, DatePipe, NgFor, NgIf } from '@angular/common';
// import { MatIconModule } from '@angular/material/icon';

// @Component({
//   selector: 'app-invoice',
//   standalone: true,
//   templateUrl: './invoice.html',
//   styleUrls: ['./invoice.css'],
//   imports: [
//     CommonModule,
//     HttpClientModule,
//     MatIconModule,
//     NgIf,
//     NgFor
//   ]
// })
// export class Invoice implements OnInit {
//   invoiceData: any[] = [];
//   errorMessage: string = '';

//   constructor(private http: HttpClient) {}

//   ngOnInit(): void {
//     const vendorId = localStorage.getItem('vendorId');

//     if (!vendorId) {
//       this.errorMessage = 'Vendor ID not found in local storage';
//       return;
//     }

//     this.http.get<any[]>(`http://localhost:3000/api/invoice/${vendorId}`).subscribe({
//       next: (data) => {
//         this.invoiceData = data.map(po => ({
//           ...po,
//           InvDate: this.parseSAPDate(po?.InvDate),
//           PaymentDate: this.parseSAPDate(po?.PaymentDate)
//         }));
//       },
//       error: (err) => {
//         console.error(err);
//         this.errorMessage = 'Failed to fetch Payment and Aging data';
//       }
//     });
//   }

//   parseSAPDate(sapDate: string | null | undefined): string {
//     const match = sapDate?.match(/\d+/);
//     const timestamp = match ? parseInt(match[0], 10) : NaN;
//     return isNaN(timestamp) ? 'Invalid date' : new Date(timestamp).toLocaleDateString('en-GB');
//   }

//   downloadPDF(invoiceNo: string): void {
//     this.http.get(`http://localhost:3000/api/pdf/${invoiceNo}`, {
//       responseType: 'blob',
//       observe: 'response'
//     }).subscribe({
//       next: (response) => {
//         if (response.body instanceof Blob) {
//           const blob = response.body;
//           const url = window.URL.createObjectURL(blob);
//           const link = document.createElement('a');
//           link.href = url;
//           link.download = `Invoice_${invoiceNo}.pdf`;
//           document.body.appendChild(link);
//           link.click();
//           document.body.removeChild(link);
//           window.URL.revokeObjectURL(url);
//         } else {
//           alert('Unexpected response type from server');
//         }
//       },
//       error: (err) => {
//         console.error('PDF download failed:', err);
//         alert(`Download failed: ${err.status === 404 ? 'PDF not found' : err.message}`);
//       }
//     });
//   }
// }

import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule, DatePipe, NgFor, NgIf } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-invoice',
  standalone: true,
  templateUrl: './invoice.html',
  styleUrls: ['./invoice.css'],
  imports: [
    CommonModule,
    HttpClientModule,
    MatIconModule,
    FormsModule,
    NgIf,
    NgFor
  ]
})
export class Invoice implements OnInit {
  invoiceData: any[] = [];
  errorMessage: string = '';
  vendorId: string | null = '';
  invoiceNumber: string = '';
   // Pagination variables
  currentPage = 1;
  itemsPerPage = 9;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.vendorId = localStorage.getItem('vendorId');

    if (!this.vendorId) {
      this.errorMessage = 'Vendor ID not found in local storage';
      return;
    }

    this.http.get<any[]>(`http://localhost:3000/api/invoice/${this.vendorId}`).subscribe({
      next: (data) => {
        this.invoiceData = data.map(po => ({
          ...po,
          InvDate: this.parseSAPDate(po?.InvDate),
          PaymentDate: this.parseSAPDate(po?.PaymentDate)
        }));
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Failed to fetch Payment and Aging data';
      }
    });
  }

  parseSAPDate(sapDate: string | null | undefined): string {
    const match = sapDate?.match(/\d+/);
    const timestamp = match ? parseInt(match[0], 10) : NaN;
    return isNaN(timestamp) ? 'Invalid date' : new Date(timestamp).toLocaleDateString('en-GB');
  }

downloadInvoice(invoiceNumber: string): void {
  // const url = `/api/invoice-pdf?invoiceNumber=${invoiceNumber}`;
  // const paddedVendorId = this.vendorId.padStart(10, '0');
  const url = `http://localhost:3000/api/invoice-pdf?vendorId=${this.vendorId}&invoiceNumber=${invoiceNumber}`;
  fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error('Failed to download PDF');
      }
      return response.blob();
    })
    .then(blob => {
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `${invoiceNumber}.pdf`;
      link.click();
      URL.revokeObjectURL(link.href);
    })
    .catch(error => {
      console.error('Download error:', error);
      alert('Failed to download invoice PDF');
    });
}
  // Pagination methods
  get totalPages(): number {
    return Math.ceil(this.invoiceData.length / this.itemsPerPage);
  }

  paginatedInvoiceData() {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return this.invoiceData.slice(start, start + this.itemsPerPage);
  }

  nextPage() {
    if (this.currentPage < this.totalPages) this.currentPage++;
  }

  prevPage() {
    if (this.currentPage > 1) this.currentPage--;
  }

  // Back button method
  goBack() {
    window.history.back();
  }
}


