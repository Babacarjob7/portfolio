import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav [class.scrolled]="scrolled">
      <div class="nav-container">
        <div class="logo">PB<span>.</span></div>
        <ul class="nav-links">
          <li><a href="#about">À propos</a></li>
          <li><a href="#skills">Compétences</a></li>
          <li><a href="#projects">Projets</a></li>
          <li><a href="#experience">Expérience</a></li>
          <li><a href="#contact" class="nav-cta">Contact</a></li>
        </ul>
        <div class="hamburger" (click)="toggleMenu()" [class.open]="menuOpen">
          <span></span><span></span><span></span>
        </div>
      </div>
      <div class="mobile-menu" [class.open]="menuOpen">
        <a href="#about" (click)="closeMenu()">À propos</a>
        <a href="#skills" (click)="closeMenu()">Compétences</a>
        <a href="#projects" (click)="closeMenu()">Projets</a>
        <a href="#experience" (click)="closeMenu()">Expérience</a>
        <a href="#contact" (click)="closeMenu()">Contact</a>
      </div>
    </nav>
  `,
  styles: [`
    nav {
      position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
      padding: 20px 0;
      transition: all 0.3s var(--ease);
    }
    nav.scrolled {
      background: rgba(255,255,255,0.95);
      backdrop-filter: blur(12px);
      padding: 14px 0;
      box-shadow: 0 1px 24px rgba(13,27,42,0.08);
    }
    .nav-container {
      max-width: 1100px; margin: 0 auto; padding: 0 24px;
      display: flex; align-items: center; justify-content: space-between;
    }
    .logo {
      font-family: var(--font-display); font-size: 24px;
      font-weight: 700; color: var(--primary);
      span { color: var(--accent); }
    }
    .nav-links {
      display: flex; list-style: none; gap: 36px; align-items: center;
    }
    .nav-links a {
      font-size: 14px; font-weight: 500; color: var(--text-muted);
      transition: color 0.2s;
      &:hover { color: var(--primary); }
    }
    .nav-cta {
      padding: 10px 24px; background: var(--primary) !important;
      color: white !important; border-radius: 6px;
      font-weight: 600 !important;
      &:hover { background: var(--secondary) !important; }
    }
    .hamburger {
      display: none; flex-direction: column; gap: 5px; cursor: pointer;
      span { width: 24px; height: 2px; background: var(--primary); display: block; transition: all 0.3s; }
    }
    .mobile-menu {
      display: none; flex-direction: column; padding: 16px 24px;
      background: white; border-top: 1px solid var(--border);
      a { padding: 12px 0; font-weight: 500; color: var(--text); border-bottom: 1px solid var(--border); }
    }
    @media(max-width: 768px) {
      .nav-links { display: none; }
      .hamburger { display: flex; }
      .mobile-menu.open { display: flex; }
    }
  `]
})
export class NavbarComponent {
  scrolled = false;
  menuOpen = false;

  @HostListener('window:scroll')
  onScroll() { this.scrolled = window.scrollY > 30; }
  toggleMenu() { this.menuOpen = !this.menuOpen; }
  closeMenu() { this.menuOpen = false; }
}