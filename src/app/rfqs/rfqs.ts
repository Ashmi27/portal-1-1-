import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-rfqs',
  templateUrl: './rfqs.html',
  styleUrls: ['./rfqs.css'], // Reuse common style
  standalone: true,
  imports: [CommonModule, HttpClientModule, FormsModule],
})
export class RfqsComponent implements OnInit {
  rfqsData: any[] = [];
  errorMessage: string = '';
  searchTerm: string = '';

  currentPage = 1;
  itemsPerPage = 9;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    const vendorId = localStorage.getItem('vendorId');

    if (vendorId) {
      this.http.get<any[]>(`http://localhost:3000/api/rfqs/${vendorId}`).subscribe({
        next: (data) => {
          this.rfqsData = data.map(rfqs => ({
            ...rfqs,
            CreatedOn: this.parseSAPDate(rfqs.CreatedOn),
            DeliveryDate: this.parseSAPDate(rfqs.DeliveryDate)
          }));
        },
        error: (error) => {
          this.errorMessage = 'Failed to fetch RFQs data';
          console.error(error);
        }
      });
    } else {
      this.errorMessage = 'Vendor ID not found in local storage';
    }
  }

  parseSAPDate(sapDate: string | undefined): string {
    if (!sapDate) return 'N/A';

    const timestamp = parseInt(sapDate.replace(/[^\d]/g, ''), 10);
    return new Date(timestamp).toLocaleDateString();
  }

  get filteredRFQsData() {
    return this.rfqsData.filter(rfqs =>
      Object.values(rfqs).some(val =>
        typeof val === 'string' &&
        val.toLowerCase().includes(this.searchTerm.toLowerCase())
      )
    );
  }

  get totalPages(): number {
    return Math.ceil(this.filteredRFQsData.length / this.itemsPerPage);
  }

  paginatedRFQsData() {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return this.filteredRFQsData.slice(start, start + this.itemsPerPage);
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
