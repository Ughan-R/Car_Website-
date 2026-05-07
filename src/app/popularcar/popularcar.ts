import { ChangeDetectorRef, Component } from '@angular/core';
import { Apiservice1 } from '../homepage/apicall1/apiservice1';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-popularcar',
  imports: [CommonModule, FormsModule],
  templateUrl: './popularcar.html',
  styleUrl: './popularcar.scss',
})
export class Popularcar {

  cardetailsinfo: any[] = [];
  filteredCars: any[] = [];
  searchQuery = '';
  sortBy = '';

  constructor(private cardetailservice: Apiservice1, private crd: ChangeDetectorRef) {}

  ngOnInit() {
    this.getcardetails();
  }

  getcardetails() {
    this.cardetailservice.getcarurl().subscribe({
      next: (data: any) => {
        this.cardetailsinfo = data;
        this.filteredCars = [...data];
        this.crd.detectChanges();
      },
      error: (err) => console.error(err),
    });
  }

  filterCars() {
    let result = [...this.cardetailsinfo];

    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      result = result.filter(car =>
        car.cardetails?.name?.toLowerCase().includes(q)
      );
    }

    if (this.sortBy === 'name') {
      result.sort((a, b) => a.cardetails?.name?.localeCompare(b.cardetails?.name));
    } else if (this.sortBy === 'price') {
      result.sort((a, b) => {
        const pA = parseFloat(String(a.cardetails?.price).replace(/[^0-9.]/g, '')) || 0;
        const pB = parseFloat(String(b.cardetails?.price).replace(/[^0-9.]/g, '')) || 0;
        return pA - pB;
      });
    }

    this.filteredCars = result;
  }
}