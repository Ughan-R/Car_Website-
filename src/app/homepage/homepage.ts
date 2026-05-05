
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component } from '@angular/core';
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
  imports: [ CommonModule, MatButtonModule, MatInputModule],
  templateUrl: './homepage.html',
  styleUrl: './homepage.scss',
})

export class Homepage {
  mobileview = false;

  carindex = 0;

  isfade = false;

  constructor(
    private carinfoservice: Apiservice1,
    private crd: ChangeDetectorRef,
  ) {}

  carcollection = [
    {
      caritem: '/asset/imageholder/black_ferrari.png',
    },
    {
      caritem: '/asset/imageholder/Green_ferrari.png',
    },
    {
      caritem: '/asset/imageholder/red_ferrari.png',
    },
    {
      caritem: '/asset/imageholder/Yellow_ferrari.png',
    },
  ];

  ngOnInit() {
    this.getcarinformation();

    // this.trigger();
  }

  carinfomation: carinformation[] = [];

  nextcar() {
    if (this.carindex < this.carcollection.length - 1) {
      this.carindex = this.carindex + 1;
    } else {
      this.carindex = 0;
    }
  }

  prevcar() {
    if (this.carindex > 0) {
      this.carindex = this.carindex - 1;
    } else {
      this.carindex = this.carcollection.length - 1;
    }
  }

  getcarinformation() {
    this.carinfoservice.getcarinfo().subscribe({
      next: (data: any) => {
        this.carinfomation = data as any[];
        this.crd.detectChanges();
      },
      error: (err) => {
        return false;
      },
    });
  }

  goToCar(index: number) {
    this.carindex = index;
  }

  // // Auto-slide
  // interval: any;
  // trigger() {
  //   this.stopAutoSlide(); // prevents duplicates
  //   this.interval = setInterval(() => {
  //     this.nextcar();
  //     this.crd.detectChanges();
  //   }, 5000); //5s
  // }

  // stopAutoSlide() {
  //   if (this.interval) {
  //     clearInterval(this.interval);
  //   }
  // }
}

