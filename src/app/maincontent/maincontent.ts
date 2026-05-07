import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-maincontent',
  imports: [RouterLink, RouterLinkActive, CommonModule, MatButtonModule, MatInputModule, RouterOutlet],
  templateUrl: './maincontent.html',
  styleUrl: './maincontent.scss',
})
export class Maincontent {

  constructor(private routes: Router) {}

  activemenu: string | null = null;
  isScrolled = false;
  mobileMenuOpen = false;

  togglemenu(menu: string) {
    this.activemenu = this.activemenu === menu ? null : menu;
  }

  toggleMobileMenu() {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  carswitch(id: string) {
    this.routes.navigate(['/maincontent/car', id]);
  }

  videos() {
    window.open('https://www.youtube.com/watch?v=c_67jy3OqqQ');
  }

  gotopopularcar() {
    this.routes.navigate(['/maincontent/popularcar']);
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 20;
  }

  @HostListener('document:click', ['$event'])
  handleClickOutside(event: Event) {
    const target = event.target as HTMLElement;
    if (!target.closest('.navbar-content')) {
      this.activemenu = null;
    }
    if (!target.closest('.hamburger') && !target.closest('.mobile-menu')) {
      this.mobileMenuOpen = false;
    }
  }
}
