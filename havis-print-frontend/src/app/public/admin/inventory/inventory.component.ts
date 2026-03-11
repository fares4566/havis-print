import { Component, OnInit, inject, ViewChild, ElementRef, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable, map, finalize, tap } from 'rxjs';
import { ProductService } from '../../../services/product/product.service';
import { CategoryService, Category } from '../../../services/category/category.service';
import { Product } from '../../../models/product.model';
import { CacheService } from '../../../services/cache/cache.service';
import { environment } from '../../../../environments/environment';
import {
  CardComponent, CardHeaderComponent, CardBodyComponent,
  TableDirective, ButtonDirective, SpinnerComponent,
  FormControlDirective, FormDirective, FormSelectDirective,
  InputGroupComponent, InputGroupTextDirective
} from '@coreui/angular';

@Component({
  selector: 'app-inventory',
  standalone: true,
  imports: [
    CommonModule, FormsModule, CardComponent, CardHeaderComponent, CardBodyComponent,
    TableDirective, ButtonDirective, SpinnerComponent,
    FormControlDirective, FormDirective, FormSelectDirective,
    InputGroupComponent, InputGroupTextDirective
  ],
  templateUrl: './inventory.component.html',
  styleUrl: './inventory.component.scss'
})
export class InventoryComponent implements OnInit {
  products: Product[] = [];
  categories: Category[] = [];
  loading = false;
  submitting = false;
  deletingId: string | null = null;
  error = '';
  editingProductId: string | null = null;
  imagePreview: string | null = null;
  selectedFile: File | null = null;

  @ViewChild('fileInput') fileInput!: ElementRef;

  newProduct: Partial<Product> = {
    name: '',
    category: '',
    basePrice: 0,
    size: '',
    description: '',
    image: ''
  };

  private productService = inject(ProductService);
  private cdr = inject(ChangeDetectorRef);
  private categoryService = inject(CategoryService);
  private cache = inject(CacheService);

  ngOnInit(): void {
    this.fetchCategories();
    this.fetchProducts();
  }

  fetchCategories(): void {
    this.categoryService.getCategories().subscribe({
      next: (res) => this.categories = res,
      error: () => this.error = 'Failed to load categories'
    });
  }

  fetchProducts(): void {
    this.loading = true;
    this.productService.getAdminProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.error = 'Failed to load products';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      const reader = new FileReader();
      reader.onload = (e: any) => this.imagePreview = e.target.result;
      reader.readAsDataURL(file);
    }
  }

  editProduct(prod: Product): void {
    this.editingProductId = prod._id || null;
    // Map category ID correctly if it's an object
    const catId = (typeof prod.category === 'object' && prod.category !== null) 
      ? (prod.category as any)._id 
      : prod.category;

    this.newProduct = { 
      ...prod,
      category: catId
    };
    
    if (prod.image) {
      this.imagePreview = this.getImgUrl(prod.image);
    } else {
      this.imagePreview = null;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  cancelEdit(): void {
    this.resetForm();
  }

  resetForm(): void {
    this.editingProductId = null;
    this.newProduct = {
      name: '',
      category: '',
      basePrice: 0,
      size: '',
      description: '',
      image: ''
    };
    this.imagePreview = null;
    this.selectedFile = null;
    if (this.fileInput) {
      this.fileInput.nativeElement.value = '';
    }
  }

  saveProduct(): void {
    if (!this.newProduct.name || !this.newProduct.category) {
      alert('Please fill in required fields');
      return;
    }

    this.submitting = true;
    const request = this.editingProductId 
      ? this.productService.updateProduct(this.editingProductId, this.newProduct as Product, this.selectedFile || undefined)
      : this.productService.createProduct(this.newProduct as Product, this.selectedFile || undefined);

    request.pipe(
      finalize(() => this.submitting = false)
    ).subscribe({
      next: () => {
        this.submitting = false;
        this.fetchProducts();
        this.resetForm();
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.submitting = false;
        console.error(err);
        alert('Failed to save product.');
        this.cdr.detectChanges();
      }
    });
  }

  deleteProduct(id: string): void {
    if (!confirm('Are you sure you want to delete this product?')) return;

    // OPTIMISTIC UPDATE
    const originalProducts = [...this.products];
    this.products = this.products.filter(p => p._id !== id);
    this.deletingId = id;

    this.productService.deleteProduct(id).pipe(
      finalize(() => this.deletingId = null)
    ).subscribe({
      next: () => {},
      error: () => {
        this.products = originalProducts;
        alert('Failed to delete product');
      }
    });
  }

  getImgUrl(imagePath: string | undefined): string {
    if (!imagePath) return 'https://placehold.co/600x400?text=No+Image';
    if (imagePath.startsWith('http') || imagePath.startsWith('data:')) return imagePath;
    return `${environment.apiUrl.replace('/api', '')}/uploads/${imagePath}`;
  }

  getCategoryName(catId: string | any): string {
    if (!catId) return '-';
    if (typeof catId === 'object' && catId.name) return catId.name;
    const found = this.categories.find(c => c._id === catId);
    return found ? found.name : 'Unknown';
  }
}
