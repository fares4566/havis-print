import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CardComponent, CardHeaderComponent, CardBodyComponent, TableDirective, BadgeComponent, SpinnerComponent, FormSelectDirective } from '@coreui/angular';
import { OrderService } from '../../services/order/order.service';
import { Order, OrderStatus } from '../../models/order.model';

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
  loading = true;
  error = '';
  orderStatuses: OrderStatus[] = ['Pending', 'In Production', 'Completed'];

  private orderService = inject(OrderService);

  ngOnInit(): void {
    this.fetchOrders();
  }

  fetchOrders(): void {
    this.loading = true;
    this.orderService.getOrders().subscribe({
      next: (response: any) => {
        this.orders = response.data || response; // Handle based on how backend sends it
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load orders';
        this.loading = false;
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
    
    // Optimistic update
    const previousStatus = order.status;
    order.status = statusEnum;
    
    this.orderService.updateOrderStatus(order._id, statusEnum).subscribe({
      next: () => {
        // success
      },
      error: () => {
        // revert on failure
        order.status = previousStatus;
        alert('Failed to update status');
      }
    });
  }
}
