import type { Product } from './product.model';
import type { Order } from './order.model';

export interface OrderItem {
    _id?: string;
    order?: string | Order;
    product?: Product;
    quantity: number;
    unitPrice: number;
    subtotal: number;
    designFile?: string;
    uploadDate?: string;
    createdAt?: string;
    updatedAt?: string;
}
