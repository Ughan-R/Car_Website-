import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, HostListener } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
// import { Serviceapi } from './callapi/serviceapi';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';

interface carinformation {
  name: string;
  performance: string;
  mileage: string;
  engine: string;
  price: string;
  information: string;
}
@Component({
  selector: 'app-maincontent',
  imports: [RouterLink, RouterLinkActive, CommonModule, MatButtonModule, MatInputModule, RouterOutlet],
  templateUrl: './maincontent.html',
  styleUrl: './maincontent.scss',
})
export class Maincontent {
  // mobileview = false;

  // carindex = 0;

  // isfade = false;

  // constructor(
  //   private carinfoservice: Serviceapi,
  //   private crd: ChangeDetectorRef,
  // ) {}

  // carcollection = [
  //   {
  //     caritem: '/asset/imageholder/black_ferrari.png',
  //   },
  //   {
  //     caritem: '/asset/imageholder/Green_ferrari.png',
  //   },
  //   {
  //     caritem: '/asset/imageholder/red_ferrari.png',
  //   },
  //   {
  //     caritem: '/asset/imageholder/Yellow_ferrari.png',
  //   },
  // ];

  // ngOnInit() {
  //   this.getcarinformation();
  //   this.trigger();
  // }

  // carinfomation: carinformation[] = [];

  // nextcar() {
  //   if (this.carindex < this.carcollection.length - 1) {
  //     this.carindex = this.carindex + 1;
  //   } else {
  //     this.carindex = 0;
  //   }
  // }

  // prevcar() {
  //   if (this.carindex > 0) {
  //     this.carindex = this.carindex - 1;
  //   } else {
  //     this.carindex = this.carcollection.length - 1;
  //   }
  // }

  // getcarinformation() {
  //   this.carinfoservice.getcarinfo().subscribe({
  //     next: (data: any) => {
  //       this.carinfomation = data as any[];
  //       this.crd.detectChanges();
  //     },
  //     error: (err) => {
  //       return false;
  //     },
  //   });
  // }

  // goToCar(index: number) {
  //   this.carindex = index;
  // }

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

  // dropdown for navbarr

  activemenu: string | null = null;

  togglemenu(menu: string) {
    if (this.activemenu === menu) {
      this.activemenu = null; // it will close the drop down
    } else {
      this.activemenu = menu;
    }
  }

  @HostListener('document:click', ['$event']) // tothe make the targeted container to be user clicked so when user click other container it will close automatically
  handleClickOutside(event: Event) {
    const target = event.target as HTMLElement;

    if (!target.closest('.navbar-content')) {
      this.activemenu = null;
    }
  }
}
