import { Category } from '../services/category/category.service';

export interface Product {
    _id?: string;
    name: string;
    title?: string; // Adding title as alias for name if needed by templates
    description?: string;
    basePrice: number;
    size?: string;
    category: string | Category; // Can be ID or populated object
    image?: string;
    createdAt?: string;
    updatedAt?: string;
}
