export type ProductCategory =
  | 'fruits'
  | 'vegetables'
  | 'himalayan'
  | 'organic_foods'
  | 'ayurvedic'
  | 'pulses_grains'
  | 'herbs_spices';

export type ProductAvailability = 'In Stock' | 'Seasonal' | 'Pre-order';

export interface Product {
  id: string;
  nameNe: string;
  nameEn: string;
  category: ProductCategory;
  categoryNameNe: string;
  categoryNameEn: string;
  price: number;
  weight: string;
  availability: ProductAvailability;
  originNe: string;
  originEn: string;
  descriptionNe: string;
  descriptionEn: string;
  image: string;
  featured?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
