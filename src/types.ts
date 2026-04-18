export type Category = 'Acoustic' | 'Electric' | 'Accessories';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface Order {
  id: string;
  userId: string;
  customerEmail: string;
  items: {
    id: string;
    name: string;
    price: number;
    quantity: number;
  }[];
  totalAmount: number;
  status: OrderStatus;
  shippingInfo?: {
    fullName: string;
    address: string;
    phone: string;
    pincode: string;
    state: string;
    paymentMethod: string;
  };
  createdAt: any;
}

export interface Discount {
  id: string;
  code: string;
  percentage: number;
  active: boolean;
}
