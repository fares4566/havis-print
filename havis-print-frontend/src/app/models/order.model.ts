import type { Client } from './client.model';
import type { OrderItem } from './order-item.model';

export type OrderStatus = 'Pending' | 'In Production' | 'Completed';

export interface Order {
    _id?: string;
    client?: Client;
    orderDate?: string;
    status: OrderStatus;
    totalPrice?: number;
    notes?: string;
    items?: OrderItem[]; // populated via virtual field from backend
    createdAt?: string;
    updatedAt?: string;
}
