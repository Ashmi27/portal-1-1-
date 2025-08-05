import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-po',
  templateUrl: './po.html',
  styleUrls: ['./po.css'],
  standalone: true,
  imports: [CommonModule, HttpClientModule, FormsModule],
})
export class PoComponent implements OnInit {
  poData: any[] = [];
  searchTerm: string = '';
  errorMessage: string = '';

  // Pagination
  currentPage = 1;
  itemsPerPage = 9;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    const vendorId = localStorage.getItem('vendorId');
    if (vendorId) {
      this.http.get<any[]>(`http://localhost:3000/api/po/${vendorId}`).subscribe({
        next: (data) => {
          this.poData = data.map(po => ({
            ...po,
            PoCreatedOn: this.parseSAPDate(po.PoCreatedOn)
          }));
        },
        error: (error) => {
          this.errorMessage = 'Failed to fetch PO data';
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

  get filteredPOData() {
    return this.poData.filter(po =>
      Object.values(po).some(val =>
        typeof val === 'string' &&
        val.toLowerCase().includes(this.searchTerm.toLowerCase())
      )
    );
  }

  get totalPages(): number {
    return Math.ceil(this.filteredPOData.length / this.itemsPerPage);
  }

  paginatedPOData() {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return this.filteredPOData.slice(start, start + this.itemsPerPage);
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
