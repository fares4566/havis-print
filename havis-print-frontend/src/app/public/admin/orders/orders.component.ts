import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs';
import { OrderService } from '../../../services/order/order.service';
import { Order, OrderStatus } from '../../../models/order.model';
import { environment } from '../../../../environments/environment';
import {
  CardComponent, CardHeaderComponent, CardBodyComponent,
  TableDirective, BadgeComponent, SpinnerComponent, FormSelectDirective
} from '@coreui/angular';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [
    CommonModule, FormsModule, CardComponent, CardHeaderComponent, CardBodyComponent,
    TableDirective, BadgeComponent, SpinnerComponent, FormSelectDirective
  ],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.scss'
})
export class OrdersComponent implements OnInit {
  orders: Order[] = [];
  loading = false;
  updatingOrderId: string | null = null;
  error = '';
  orderStatuses: OrderStatus[] = ['Pending', 'In Production', 'Completed'];
  expandedOrderId: string | null = null;
  uploadsUrl = `${environment.apiUrl.replace('/api', '')}/uploads`;

  private orderService = inject(OrderService);
  private cdr = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.fetchOrders();
  }

  fetchOrders(): void {
    this.loading = true;
    this.orderService.getAdminOrders().subscribe({
      next: (data) => {
        this.orders = data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.error = 'Failed to load orders';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  getBadgeColor(status: string): string {
    switch (status) {
      case 'Pending': return 'warning';
      case 'In Production': return 'info';
      case 'Completed': return 'success';
      default: return 'secondary';
    }
  }

  updateStatus(order: Order, newStatus: string): void {
    const statusEnum = newStatus as OrderStatus;
    if (!order._id || order.status === statusEnum) return;

    // OPTIMISTIC UPDATE: Update UI instantly (<0.1s)
    const previousStatus = order.status;
    order.status = statusEnum;
    this.updatingOrderId = order._id;

    this.orderService.updateOrderStatus(order._id, statusEnum).pipe(
      finalize(() => this.updatingOrderId = null)
    ).subscribe({
      next: () => {
        this.fetchOrders();
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
        // Rollback on error
        order.status = previousStatus;
        alert('Failed to update status.');
        this.cdr.detectChanges();
      }
    });
  }

  toggleOrderItems(orderId: string): void {
    this.expandedOrderId = this.expandedOrderId === orderId ? null : orderId;
  }

  getImgUrl(path: string | undefined): string {
    if (!path) return '';
    return `${this.uploadsUrl}/${path}`;
  }
}
