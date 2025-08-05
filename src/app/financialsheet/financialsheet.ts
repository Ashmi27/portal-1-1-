import { Component } from '@angular/core';
import {Router} from '@angular/router'
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-financialsheet',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './financialsheet.html',
  styleUrl: './financialsheet.css'
})
export class Financialsheet {
 constructor(private router: Router) {}

  navigate(section: string) {
    this.router.navigate([`/home/${section}`]);
  }
}
