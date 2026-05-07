import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component } from '@angular/core';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { Apiservice1 } from './apicall1/apiservice1';

interface carinformation {
  name: string;
  performance: string;
  mileage: string;
  engine: string;
  price: string;
  information: string;
}

@Component({
  selector: 'app-homepage',
  imports: [CommonModule, MatButtonModule, MatInputModule],
  templateUrl: './homepage.html',
  styleUrl: './homepage.scss',
})
export class Homepage {

  carindex = 0;

  constructor(
    private carinfoservice: Apiservice1,
    private crd: ChangeDetectorRef,
    private router: Router,
  ) {}

  carcollection = [
    { caritem: '/asset/imageholder/black_ferrari.png' },
    { caritem: '/asset/imageholder/Green_ferrari.png' },
    { caritem: '/asset/imageholder/red_ferrari.png' },
    { caritem: '/asset/imageholder/Yellow_ferrari.png' },
  ];

  carinfomation: carinformation[] = [];

  ngOnInit() {
    this.getcarinformation();
  }

  nextcar() {
    this.carindex = this.carindex < this.carcollection.length - 1
      ? this.carindex + 1
      : 0;
  }

  prevcar() {
    this.carindex = this.carindex > 0
      ? this.carindex - 1
      : this.carcollection.length - 1;
  }

  goToCar(index: number) {
    this.carindex = index;
  }

  getcarinformation() {
    this.carinfoservice.getcarinfo().subscribe({
      next: (data: any) => {
        this.carinfomation = data as any[];
        this.crd.detectChanges();
      },
      error: () => false,
    });
  }

  gotopopular() {
    this.router.navigate(['/maincontent/popularcar']);
  }
}
