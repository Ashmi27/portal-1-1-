import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-gr',
  templateUrl: './gr.html',
  styleUrls: ['./gr.css'], // Reusing po.css for consistency
  standalone: true,
  imports: [CommonModule, HttpClientModule, FormsModule],
})
export class GrComponent implements OnInit {
  grData: any[] = [];
  errorMessage: string = '';
  searchTerm: string = '';

  currentPage = 1;
  itemsPerPage = 9;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    const vendorId = localStorage.getItem('vendorId');

    if (!vendorId) {
      this.errorMessage = 'Vendor ID not found in local storage';
      return;
    }

    this.http.get<any[]>(`http://localhost:3000/api/gr/${vendorId}`).subscribe({
      next: (data) => {
        this.grData = data.map(gr => ({
          ...gr,
          GrPostingDate: this.parseSAPDate(gr?.GrPostingDate),
          GrPostingTime: this.convertDuration(gr?.GrPostingTime),
        }));
      },
      error: (error) => {
        this.errorMessage = 'Failed to fetch GR data';
        console.error(error);
      }
    });
  }

  parseSAPDate(sapDate: string | null | undefined): string {
    const match = sapDate?.match(/\d+/);
    const timestamp = match ? parseInt(match[0], 10) : NaN;
    return isNaN(timestamp) ? 'Invalid date' : new Date(timestamp).toLocaleDateString();
  }

  convertDuration(isoDuration: string | null | undefined): string {
    if (!isoDuration) return 'Invalid time';

    const regex = /PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/;
    const matches = isoDuration.match(regex);
    if (!matches) return 'Invalid time';

    const pad = (n: number) => n.toString().padStart(2, '0');
    const hours = parseInt(matches[1] || '0', 10);
    const minutes = parseInt(matches[2] || '0', 10);
    const seconds = parseInt(matches[3] || '0', 10);

    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  }

  get filteredGRData() {
    return this.grData.filter(gr =>
      Object.values(gr).some(val =>
        typeof val === 'string' &&
        val.toLowerCase().includes(this.searchTerm.toLowerCase())
      )
    );
  }

  get totalPages(): number {
    return Math.ceil(this.filteredGRData.length / this.itemsPerPage);
  }

  paginatedGRData() {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return this.filteredGRData.slice(start, start + this.itemsPerPage);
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
