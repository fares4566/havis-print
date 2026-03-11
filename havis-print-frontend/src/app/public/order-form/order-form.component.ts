import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { OrderService } from '../../services/order/order.service';
import { ProductService } from '../../services/product/product.service';
import { CategoryService, Category } from '../../services/category/category.service';
import { Product } from '../../models/product.model';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-order-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './order-form.component.html',
  styleUrl: './order-form.component.scss'
})
export class OrderFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private orderService = inject(OrderService);
  private productService = inject(ProductService);
  private categoryService = inject(CategoryService);

  orderForm!: FormGroup;
  isSubmitting = false;
  successMessage = '';
  errorMessage = '';

  categories: Category[] = [];
  allProducts: Product[] = [];
  filteredProducts: { [index: number]: Product[] } = {};
  uploadedFiles: { [index: number]: File } = {};

  ngOnInit(): void {
    this.loadData();
    this.initForm();
  }

  loadData(): void {
    this.categoryService.getCategories().subscribe({
      next: (cats) => this.categories = cats,
      error: (err) => console.error('Error fetching categories:', err)
    });

    this.productService.getProducts().subscribe({
      next: (products) => this.allProducts = products,
      error: (err) => console.error('Error fetching products:', err)
    });
  }

  initForm(): void {
    this.orderForm = this.fb.group({
      clientName: ['', [Validators.required, Validators.minLength(3)]],
      clientPhone: ['', [Validators.required, Validators.pattern('^[0-9+() -]*$')]],
      clientEmail: ['', [Validators.email]],
      notes: [''],
      items: this.fb.array([
        this.createItemFormGroup(0)
      ])
    });
  }

  get items(): FormArray {
    return this.orderForm.get('items') as FormArray;
  }

  createItemFormGroup(index: number): FormGroup {
    const group = this.fb.group({
      productCategory: ['', Validators.required],
      productId: ['', Validators.required],
      quantity: [1, [Validators.required, Validators.min(1)]],
      details: [''] 
    });

    // Reset product selection when category changes
    group.get('productCategory')?.valueChanges.subscribe(categoryId => {
      this.filteredProducts[index] = this.allProducts.filter(p => {
        const catId = typeof p.category === 'string' ? p.category : p.category?._id;
        return catId === categoryId;
      });
      group.patchValue({ productId: '' });
    });

    return group;
  }

  addItem(): void {
    const index = this.items.length;
    this.items.push(this.createItemFormGroup(index));
  }

  removeItem(index: number): void {
    if (this.items.length > 1) {
      this.items.removeAt(index);
      delete this.uploadedFiles[index];
      // Re-index remaining files
      const newFiles: { [index: number]: File } = {};
      let counter = 0;
      for (const idx in this.uploadedFiles) {
        const oldIdx = Number(idx);
        if (oldIdx !== index && oldIdx > index) {
          newFiles[oldIdx - 1] = this.uploadedFiles[oldIdx];
        } else if (oldIdx < index) {
          newFiles[oldIdx] = this.uploadedFiles[oldIdx];
        }
      }
      this.uploadedFiles = newFiles;
    }
  }

  onFileChange(event: any, index: number): void {
    const file = event.target.files[0];
    if (file) {
      this.uploadedFiles[index] = file;
    } else {
      delete this.uploadedFiles[index];
    }
  }

  getProductImage(productId: string): string {
    const product = this.allProducts.find(p => p._id === productId);
    if (!product) return 'https://placehold.co/400x300?text=Printing+Product';
    
    if (product.image) {
      if (product.image.startsWith('assets')) return product.image;
      const baseUrl = environment.apiUrl.replace('/api', '');
      return `${baseUrl}/uploads/${product.image}`;
    }
    return 'https://placehold.co/400x300?text=Printing+Product';
  }

  calculateEstimatedTotal(): number {
    let total = 0;
    for (let i = 0; i < this.items.length; i++) {
      const item = this.items.at(i).value;
      if (item.productId && item.quantity) {
        const product = this.allProducts.find(p => p._id === item.productId);
        if (product) {
          total += product.basePrice * item.quantity;
        }
      }
    }
    return total;
  }

  onSubmit(): void {
    if (this.orderForm.invalid) {
      this.orderForm.markAllAsTouched();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';
    this.successMessage = '';

    const formValue = this.orderForm.value;

    const orderPayload = {
      client: {
        name: formValue.clientName,
        phone: formValue.clientPhone,
        email: formValue.clientEmail
      },
      notes: formValue.notes,
      items: formValue.items.map((item: any, index: number) => {
        const product = this.allProducts.find(p => p._id === item.productId);
        return {
          product: item.productId,
          quantity: item.quantity,
          unitPrice: product ? product.basePrice : 0,
          notes: item.details,
          hasFile: !!this.uploadedFiles[index]
        };
      }),
      totalPrice: this.calculateEstimatedTotal(),
      status: 'Pending'
    };

    const filesToUpload: File[] = [];
    for (let i = 0; i < formValue.items.length; i++) {
        if (this.uploadedFiles[i]) {
            filesToUpload.push(this.uploadedFiles[i]);
        }
    }

    this.orderService.createOrder(orderPayload, filesToUpload).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.successMessage = 'Your order has been placed successfully! We will contact you soon.';
        this.orderForm.reset();
        this.items.clear();
        this.items.push(this.createItemFormGroup(0));
        this.uploadedFiles = {};
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
      error: (err) => {
        this.isSubmitting = false;
        this.errorMessage = err.error?.message || 'Failed to place order. Please try again.';
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }
}
