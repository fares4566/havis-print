import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../services/product/product.service';
import { CategoryService, Category } from '../../services/category/category.service';
import { Product } from '../../models/product.model';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="products-hero">
      <div class="container hero-content">
        <h1>Our Premium Products</h1>
        <p>Explore a selection of high-quality printing solutions for every business need.</p>
      </div>
    </section>

    <div class="container products-page">
      <aside class="filters">
        <h3>Categories</h3>
        <div class="filter-list">
          <button (click)="setFilter('All')" [class.active]="currentFilter === 'All'">All Products</button>
          <button *ngFor="let cat of categories" (click)="setFilter(cat.name)" [class.active]="currentFilter === cat.name">
            {{ cat.name }}
          </button>
        </div>
      </aside>

      <div class="products-grid-container">
        <div class="products-header">
           <span>Showing {{ filteredProducts.length }} products</span>
        </div>
        
        <div class="products-grid">
          <div class="product-card" *ngFor="let product of filteredProducts">
            <div class="card-img-wrapper">
              <img [src]="getImageUrl(product.image)" [alt]="product.name">
              <div class="card-overlay">
                 <button (click)="orderProduct(product)">Order Now</button>
              </div>
            </div>
            <div class="card-details">
              <h4>{{ product.name }}</h4>
              <p>{{ product.description }}</p>
               <div class="card-footer">
                  <span class="category-badge">{{ getCategoryName(product.category) }}</span>
                  <button class="order-btn" (click)="orderProduct(product)">Place Order</button>
               </div>
            </div>
          </div>
        </div>
        
        <div *ngIf="filteredProducts.length === 0" class="no-products">
           <p>No products found in this category.</p>
           <button (click)="setFilter('All')">Clear Filters</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .products-hero {
      background: linear-gradient(135deg, #1a1a1a 0%, #321fdb 100%);
      color: #fff;
      padding: 5rem 0;
      text-align: center;
      margin-bottom: 3rem;
    }
    .products-hero h1 { font-size: 3rem; font-weight: 800; margin-bottom: 1rem; }
    .products-hero p { font-size: 1.2rem; opacity: 0.9; max-width: 600px; margin: 0 auto; }
    
    .products-page {
      display: grid;
      grid-template-columns: 250px 1fr;
      gap: 3rem;
      max-width: 1200px;
      margin: 0 auto 5rem;
      padding: 0 2rem;
    }
    
    .filters {
      position: sticky;
      top: 100px;
      height: fit-content;
    }
    .filters h3 { margin-bottom: 1.5rem; font-size: 1.2rem; font-weight: 700; color: #333; }
    .filter-list { display: flex; flex-direction: column; gap: 0.5rem; }
    .filter-list button {
      text-align: left;
      padding: 0.8rem 1rem;
      border: none;
      background: transparent;
      border-radius: 6px;
      color: #555;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s ease;
    }
    .filter-list button:hover { background: #f0f0f0; color: #321fdb; }
    .filter-list button.active { background: rgba(50, 31, 219, 0.1); color: #321fdb; font-weight: 600; }
    
    .products-grid-container {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
    .products-header {
      padding-bottom: 1rem;
      border-bottom: 1px solid #eee;
      color: #777;
    }
    
    .products-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 2rem;
    }
    .product-card {
      background: #fff;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
      transition: transform 0.3s ease, box-shadow 0.3s ease;
      display: flex;
      flex-direction: column;
    }
    .product-card:hover {
      transform: translateY(-10px);
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
    }
    .card-img-wrapper {
      position: relative;
      height: 200px;
      overflow: hidden;
    }
    .card-img-wrapper img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.5s ease;
    }
    .product-card:hover .card-img-wrapper img { transform: scale(1.1); }
    .card-overlay {
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(0, 0, 0, 0.4);
      display: flex;
      justify-content: center;
      align-items: center;
      opacity: 0;
      transition: opacity 0.3s ease;
    }
    .product-card:hover .card-overlay { opacity: 1; }
    .card-overlay button {
      background: #fff;
      color: #333;
      border: none;
      padding: 0.8rem 1.5rem;
      border-radius: 30px;
      font-weight: 600;
      cursor: pointer;
      transform: translateY(20px);
      transition: all 0.3s ease;
    }
    .product-card:hover .card-overlay button { transform: translateY(0); }
    
    .card-details { padding: 1.5rem; flex: 1; display: flex; flex-direction: column; }
    .card-details h4 { margin-bottom: 0.5rem; font-size: 1.25rem; font-weight: 700; color: #333; }
    .card-details p { color: #666; font-size: 0.95rem; margin-bottom: 1.5rem; flex: 1; line-height: 1.5; }
    
    .card-footer { display: flex; justify-content: space-between; align-items: center; }
    .category-badge {
      background: #f0f2f5;
      padding: 0.3rem 0.8rem;
      border-radius: 20px;
      font-size: 0.75rem;
      font-weight: 600;
      color: #666;
    }
    .order-btn {
      color: #321fdb;
      background: transparent;
      border: none;
      font-weight: 700;
      cursor: pointer;
      font-size: 0.9rem;
    }
    .order-btn:hover { text-decoration: underline; }
    
    .no-products {
      text-align: center;
      padding: 5rem 0;
      color: #777;
    }
    .no-products button {
      margin-top: 1rem;
      background: #321fdb;
      color: #fff;
      border: none;
      padding: 0.6rem 1.2rem;
      border-radius: 6px;
      cursor: pointer;
    }
  `]
})
export class ProductsComponent implements OnInit {
  categories: Category[] = [];
  products: Product[] = [];
  filteredProducts: Product[] = [];
  currentFilter = 'All';

  constructor(
    private router: Router, 
    private route: ActivatedRoute,
    private productService: ProductService,
    private categoryService: CategoryService
  ) {}

  ngOnInit() {
    this.loadData();
    this.route.queryParams.subscribe(params => {
      if (params['category']) {
        this.currentFilter = params['category'];
        this.applyFilter();
      }
    });
  }

  loadData() {
    this.categoryService.getCategories().subscribe(categories => {
      this.categories = categories;
    });

    this.productService.getProducts().subscribe(products => {
      this.products = products;
      this.applyFilter();
    });
  }

  setFilter(categoryName: string) {
    this.currentFilter = categoryName;
    this.applyFilter();
  }

  applyFilter() {
    if (this.currentFilter === 'All') {
      this.filteredProducts = this.products;
    } else {
      this.filteredProducts = this.products.filter(p => {
        const catName = this.getCategoryName(p.category);
        return catName === this.currentFilter;
      });
    }
  }

  getCategoryName(category: string | Category): string {
    if (typeof category === 'string') return category;
    return category?.name || 'Uncategorized';
  }

  getImageUrl(imagePath: string | undefined): string {
    if (!imagePath) return 'assets/havis%20assets/logo.jpg';
    if (imagePath.startsWith('assets')) return imagePath;
    // Assuming backend serves uploads from /uploads
    const base = environment.apiUrl.replace('/api', '');
    return `${base}/uploads/${imagePath}`;
  }

  orderProduct(product: Product) {
    this.router.navigate(['/order'], { queryParams: { product: product.name } });
  }
}
