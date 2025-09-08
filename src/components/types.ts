// src/types.ts
// src/components/types.ts
export interface Review {
  id: number;
  publicName: string;
  title: string;
  comment: string;
  rating: number;
  createdAt: string;
}


export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  quantity: number;
  image: string;
  farmerName: string;
  farmerEmail: string;
}

// src/components/types.ts

export interface OrderItem {
  productId: number;
  name: string;
  price: number;
  quantity: number;
  imageUrl?: string;
}

export type OrderStatus = "PLACED" | "SHIPPED" | "OUT_FOR_DELIVERY" | "DELIVERED";

export interface Order {
  id: number;
  createdAt: string; // or Date, but you’re treating it as string
  status: OrderStatus;
  items: OrderItem[];
}
