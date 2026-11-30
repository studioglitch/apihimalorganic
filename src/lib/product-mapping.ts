import { INITIAL_PRODUCTS } from '@/data/products';
import { Product, ProductAvailability, ProductCategory } from '@/types/product';

export interface ProductRow {
  id: string;
  slug: string;
  name_en: string;
  name_ne: string;
  category: ProductCategory;
  price: number;
  weight: string;
  image_url: string;
  origin: string;
  origin_ne: string;
  origin_en: string;
  description_en: string;
  description_ne: string;
  stock_status: ProductAvailability;
  is_active: boolean;
  is_featured: boolean;
}

const categoryLabels = new Map(
  INITIAL_PRODUCTS.map((product) => [
    product.category,
    { nameNe: product.categoryNameNe, nameEn: product.categoryNameEn },
  ]),
);

export function productToRow(product: Product) {
  return {
    slug: product.id,
    name_en: product.nameEn,
    name_ne: product.nameNe,
    category: product.category,
    price: product.price,
    weight: product.weight,
    image_url: product.image,
    origin: product.originEn,
    origin_ne: product.originNe,
    origin_en: product.originEn,
    description_en: product.descriptionEn,
    description_ne: product.descriptionNe,
    stock_status: product.availability,
    is_active: true,
    is_featured: Boolean(product.featured),
  };
}

export function rowToProduct(row: ProductRow): Product {
  const labels = categoryLabels.get(row.category);
  return {
    id: row.slug,
    nameEn: row.name_en,
    nameNe: row.name_ne,
    category: row.category,
    categoryNameNe: labels?.nameNe ?? row.category,
    categoryNameEn: labels?.nameEn ?? row.category,
    price: Number(row.price),
    weight: row.weight,
    availability: row.stock_status,
    originNe: row.origin_ne,
    originEn: row.origin_en,
    descriptionEn: row.description_en,
    descriptionNe: row.description_ne,
    image: row.image_url,
    featured: row.is_featured,
  };
}

export function initialProductRows() {
  return INITIAL_PRODUCTS.map(productToRow);
}
