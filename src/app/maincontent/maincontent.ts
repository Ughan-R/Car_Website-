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
