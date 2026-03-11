import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-public-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <nav class="public-nav">
      <div class="container nav-container">
        <div class="nav-logo" routerLink="/home">
           <img src="assets/havis%20assets/logo.jpg" alt="Havis Print Logo">
           <span>Havis Print</span>
        </div>
        <div class="nav-links">
          <a routerLink="/home" routerLinkActive="active">Home</a>
          <a routerLink="/products" routerLinkActive="active">Products</a>
          <a routerLink="/contact" routerLinkActive="active">Contact Us</a>
          <button class="nav-cta" routerLink="/order">Order Now</button>
        </div>
      </div>
    </nav>

    <main>
      <router-outlet></router-outlet>
    </main>

    <footer class="public-footer">
      <div class="container footer-grid">
        <div class="footer-info">
          <h3>Havis Print</h3>
          <p>Your one-stop shop for premium printing solutions. From business cards to banners, we bring your vision to life.</p>
        </div>
        <div class="footer-links">
          <h4>Links</h4>
          <a routerLink="/home">Home</a>
          <a routerLink="/products">Products</a>
          <a routerLink="/contact">Contact</a>
          <a routerLink="/order">Order Now</a>
        </div>
        <div class="footer-contact">
          <h4>Contact Information</h4>
            <div class="info-item">
              <div class="icon-circle"><i class="cil-location-pin"></i></div>
              <div>
                <h4>Address</h4>
                <p>123 Print Street, Creative City</p>
              </div>
            </div>
            <div class="info-item">
              <div class="icon-circle"><i class="cil-cursor"></i></div>
              <div>
                <h4>Call Us</h4>
                <p>+1 234 567 890</p>
              </div>
            </div>
            <div class="info-item">
              <div class="icon-circle"><i class="cil-envelope-open"></i></div>
              <div>
                <h4>Email Us</h4>
                <p>info@havisprint.com</p>
              </div>
            </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2026 Havis Print. All rights reserved.</p>
      </div>
    </footer>
  `,
  styles: [`
    .public-nav {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(10px);
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
      z-index: 1000;
      padding: 1rem 0;
    }
    .nav-container {
      display: flex;
      justify-content: space-between;
      align-items: center;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
    }
    .nav-logo {
      display: flex;
      align-items: center;
      gap: 1rem;
      cursor: pointer;
      font-size: 1.5rem;
      font-weight: 700;
      color: #333;
    }
    .nav-logo img {
      height: 48px;
    }
    .nav-links {
      display: flex;
      align-items: center;
      gap: 2rem;
    }
    .nav-links a {
      text-decoration: none;
      color: #555;
      font-weight: 500;
      transition: color 0.3s ease;
    }
    .nav-links a:hover, .nav-links a.active {
      color: #321fdb;
    }
    .nav-cta {
      background: #321fdb;
      color: #fff;
      border: none;
      padding: 0.8rem 1.5rem;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
    }
    .nav-cta:hover {
      background: #2818b0;
      transform: translateY(-2px);
      box-shadow: 0 4px 15px rgba(50, 31, 219, 0.3);
    }
    main {
      padding-top: 80px;
      min-height: calc(100vh - 80px - 300px);
    }
    .public-footer {
      background: #1a1a1a;
      color: #fff;
      padding: 4rem 0 2rem;
      margin-top: 4rem;
    }
    .footer-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 3rem;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
    }
    .footer-info h3 { margin-bottom: 1.5rem; }
    .footer-links h4, .footer-contact h4 { margin-bottom: 1.5rem; }
    .footer-links { display: flex; flex-direction: column; gap: 0.8rem; }
    .footer-links a { 
      color: #aaa; 
      text-decoration: none; 
      transition: color 0.3s; 
    }
    .footer-links a:hover { color: #fff; }
    .footer-contact p { color: #aaa; margin-bottom: 0.8rem; }
    .footer-bottom {
      border-top: 1px solid #333;
      margin-top: 3rem;
      padding-top: 2rem;
      text-align: center;
      color: #777;
    }
    .container {
      width: 100%;
      padding-right: var(--bs-gutter-x, .75rem);
      padding-left: var(--bs-gutter-x, .75rem);
      margin-right: auto;
      margin-left: auto;
    }
  `]
})
export class PublicLayoutComponent {}
