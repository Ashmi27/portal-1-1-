import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-payment-aging',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './payment-aging.html',
  styleUrls: ['./payment-aging.css']
})
export class PaymentAging implements OnInit {
  paymentData: any[] = [];
  errorMessage: string = '';
   // Pagination variables
  currentPage = 1;
  itemsPerPage = 9;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    const vendorId = localStorage.getItem('vendorId');

    if (!vendorId) {
      this.errorMessage = 'Vendor ID not found in local storage';
      return;
    }

    this.http.get<any[]>(`http://localhost:3000/api/payment-aging/${vendorId}`).subscribe({
      next: (data) => {
        this.paymentData = data.map(payment => ({
          ...payment,
          InvDate: this.parseSAPDate(payment?.InvDate),
          DueDate: this.parseSAPDate(payment?.DueDate),
          CreatedOn: this.parseSAPDate(payment?.CreatedOn),
          DeliveryDate: this.parseSAPDate(payment?.DeliveryDate)
        }));
      },
      error: (error) => {
        this.errorMessage = 'Failed to fetch Payment and Aging data';
        console.error(error);
      }
    });
  }

  // Convert SAP-style /Date(1234567890)/ to dd/MM/yyyy
  parseSAPDate(sapDate: string | null | undefined): string {
    const match = sapDate?.match(/\d+/);
    const timestamp = match ? parseInt(match[0], 10) : NaN;
    return isNaN(timestamp) ? 'Invalid date' : new Date(timestamp).toLocaleDateString('en-GB');
  }

  // Pagination methods
  get totalPages(): number {
    return Math.ceil(this.paymentData.length / this.itemsPerPage);
  }

  paginatedPaymentData() {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return this.paymentData.slice(start, start + this.itemsPerPage);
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


