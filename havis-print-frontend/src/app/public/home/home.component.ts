import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product/product.service';
import { Product } from '../../models/product.model';
import { Category } from '../../services/category/category.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  products: Product[] = [];

  constructor(
    public router: Router,
    private productService: ProductService
  ) { }

  ngOnInit() {
    this.loadFeaturedProducts();
  }

  loadFeaturedProducts() {
    this.productService.getProducts().subscribe(products => {
      // Show first 8 products as "featured"
      this.products = products.slice(0, 8);
    });
  }

  scrollToAbout() {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

  getCategoryName(category: string | Category): string {
    if (typeof category === 'string') return category;
    return category?.name || 'Uncategorized';
  }

  getImageUrl(imagePath: string | undefined): string {
    if (!imagePath) return 'assets/havis%20assets/logo.jpg';
    if (imagePath.startsWith('assets')) return imagePath;
    const base = environment.apiUrl.replace('/api', '');
    return `${base}/uploads/${imagePath}`;
  }

  orderNow() {
    this.router.navigate(['/order']);
  }
}
