import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, HostListener } from '@angular/core';
import { Route, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
@Component({
  selector: 'app-maincontent',
  imports: [RouterLink, RouterLinkActive, CommonModule, MatButtonModule, MatInputModule, RouterOutlet],
  templateUrl: './maincontent.html',
  styleUrl: './maincontent.scss',
})
export class Maincontent {
 
  constructor(private routes:Router){}
  // dropdown for navbarr

  activemenu: string | null = null;

  togglemenu(menu: string) {
    if (this.activemenu === menu) {
      this.activemenu = null; // it will close the drop down
    } else {
      this.activemenu = menu;
    }
  }

  carswitch(id:string){
    this.routes.navigate(['/maincontent/car',id]);
  }

  videos(){
   window.open('https://www.youtube.com/watch?v=c_67jy3OqqQ');
  }

  @HostListener('document:click', ['$event']) // tothe make the targeted container to be user clicked so when user click other container it will close automatically
  handleClickOutside(event: Event) {
    const target = event.target as HTMLElement;

    if (!target.closest('.navbar-content')) {
      this.activemenu = null;
    }
  }

  scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth' // optional animation
  });
}

gotopopularcar(){
  this.routes.navigate(['/maincontent/popularcar']);
}
}
