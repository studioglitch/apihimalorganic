export type OrderStatus = 'new' | 'confirmed' | 'delivered' | 'cancelled';

export interface AdminOrder {
  id: string;
  customer_name: string;
  customer_phone: string;
  customer_address: string;
  customer_notes: string;
  items: Array<{
    name_en: string;
    name_ne: string;
    quantity: number;
    unit_price: number;
    weight: string;
    line_total: number;
  }>;
  subtotal: number;
  delivery_charge: number;
  total: number;
  payment_method: 'COD';
  status: OrderStatus;
  created_at: string;
}

export interface WholesaleLead {
  id: string;
  shop_name: string;
  owner_name: string;
  location: string;
  phone: string;
  categories: string[];
  monthly_volume: string;
  notes: string;
  created_at: string;
}
