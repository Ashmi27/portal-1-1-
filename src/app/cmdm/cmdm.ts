// import { CommonModule } from '@angular/common';
// import { HttpClient, HttpClientModule } from '@angular/common/http';
// import { Component, OnInit } from '@angular/core';
// import { FormsModule } from '@angular/forms';  // <-- import this for ngModel

// @Component({
//   selector: 'app-cmdm',
//   standalone: true,
//   imports: [CommonModule, HttpClientModule, FormsModule], // add FormsModule here
//   templateUrl: './cmdm.html',
//   styleUrls: ['./cmdm.css']
// })
// export class Cmdm implements OnInit {
//   cmdmData: any[] = [];
//    searchTerm: string = '';
//   filteredData: any[] = [];
//   errorMessage: string = '';
//   memoTypes: string[] = [];
//   selectedMemoType: string = '';
//     // Pagination
//   currentPage = 1;
//   itemsPerPage = 9;

//   constructor(private http: HttpClient) {}

//   ngOnInit(): void {
//     const vendorId = localStorage.getItem('vendorId');

//     if (!vendorId) {
//       this.errorMessage = 'Vendor ID not found in local storage';
//       return;
//     }

//     this.http.get<any[]>(`http://localhost:3000/api/cmdm/${vendorId}`).subscribe({
//       next: (data) => {
//         this.cmdmData = data.map(item => ({
//           ...item,
//           InvBillingDate: this.parseSAPDate(item.InvBillingDate),
//           InvPostingDate: this.parseSAPDate(item.InvPostingDate)
//         }));

//         // Initialize memo types for filter dropdown
//         this.memoTypes = Array.from(new Set(this.cmdmData.map(item => item.MemoType))).filter(Boolean);

//         // Initialize filtered data as full list
//         this.filteredData = [...this.cmdmData];
//       },
//       error: (error) => {
//         this.errorMessage = 'Failed to fetch CMDM data';
//         console.error(error);
//       }
//     });
//   }

//   parseSAPDate(sapDate: string | undefined): string {
//     if (!sapDate) return 'N/A';

//     const match = sapDate.match(/\d+/);
//     if (!match) return 'Invalid';

//     const timestamp = parseInt(match[0], 10);
//     return new Date(timestamp).toLocaleDateString('en-GB');
//   }

//   filterData(): void {
//     if (!this.selectedMemoType) {
//       this.filteredData = [...this.cmdmData];
//     } else {
//       this.filteredData = this.cmdmData.filter(item => item.MemoType === this.selectedMemoType);
//     }
//   }

//     get filteredCMDMData() {
//     return this.cmdmData.filter(cmdm =>
//       Object.values(cmdm).some(val =>
//         typeof val === 'string' &&
//         val.toLowerCase().includes(this.searchTerm.toLowerCase())
//       )
//     );
//   }

//   get totalPages(): number {
//     return Math.ceil(this.filteredCMDMData.length / this.itemsPerPage);
//   }

//   paginatedCMDMData() {
//     const start = (this.currentPage - 1) * this.itemsPerPage;
//     return this.filteredCMDMData.slice(start, start + this.itemsPerPage);
//   }

//   nextPage() {
//     if (this.currentPage < this.totalPages) this.currentPage++;
//   }

//   prevPage() {
//     if (this.currentPage > 1) this.currentPage--;
//   }
//   goBack() {
//   window.history.back();
// }

// }

import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cmdm',
  standalone: true,
  imports: [CommonModule, HttpClientModule, FormsModule],
  templateUrl: './cmdm.html',
  styleUrls: ['./cmdm.css']
})
export class Cmdm implements OnInit {
  cmdmData: any[] = [];
  searchTerm: string = '';
  filteredData: any[] = [];
  errorMessage: string = '';
  memoTypes: string[] = [];
  selectedMemoType: string = '';
  
  // Pagination
  currentPage = 1;
  itemsPerPage = 9;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    const vendorId = localStorage.getItem('vendorId');

    if (!vendorId) {
      this.errorMessage = 'Vendor ID not found in local storage';
      return;
    }

    this.http.get<any[]>(`http://localhost:3000/api/cmdm/${vendorId}`).subscribe({
      next: (data) => {
        this.cmdmData = data.map(item => ({
          ...item,
          InvBillingDate: this.parseSAPDate(item.InvBillingDate),
          InvPostingDate: this.parseSAPDate(item.InvPostingDate)
        }));

        // Initialize memo types for filter dropdown
        this.memoTypes = Array.from(new Set(this.cmdmData.map(item => item.MemoType))).filter(Boolean);

        // Initialize filtered data as full list
        this.filteredData = [...this.cmdmData];
        this.resetPagination();
      },
      error: (error) => {
        this.errorMessage = 'Failed to fetch CMDM data';
        console.error(error);
      }
    });
  }

  parseSAPDate(sapDate: string | undefined): string {
    if (!sapDate) return 'N/A';

    const match = sapDate.match(/\d+/);
    if (!match) return 'Invalid';

    const timestamp = parseInt(match[0], 10);
    return new Date(timestamp).toLocaleDateString('en-GB');
  }

  // Combined filtering method that handles both memo type and search term
  filterData(): void {
    let filtered = [...this.cmdmData];

    // Filter by memo type if selected
    if (this.selectedMemoType) {
      filtered = filtered.filter(item => item.MemoType === this.selectedMemoType);
    }

    // Filter by search term if provided
    if (this.searchTerm.trim()) {
      filtered = filtered.filter(item =>
        Object.values(item).some(val =>
          typeof val === 'string' &&
          val.toLowerCase().includes(this.searchTerm.toLowerCase())
        )
      );
    }

    this.filteredData = filtered;
    this.resetPagination();
  }

  // Call this method when search term changes
  onSearchChange(): void {
    this.filterData();
  }

  // Reset pagination to first page
  resetPagination(): void {
    this.currentPage = 1;
  }

  get totalPages(): number {
    return Math.ceil(this.filteredData.length / this.itemsPerPage);
  }

  paginatedCMDMData() {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return this.filteredData.slice(start, start + this.itemsPerPage);
  }

  nextPage() {
    if (this.currentPage < this.totalPages) this.currentPage++;
  }

  prevPage() {
    if (this.currentPage > 1) this.currentPage--;
  }

  goBack() {
    window.history.back();
  }
}