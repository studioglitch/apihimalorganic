import { Product } from '@/types/product';
import { INITIAL_PRODUCTS } from './products';

const STORAGE_KEY = 'apihimal_products_data';
const PRODUCTS_UPDATED_EVENT = 'apihimal_products_updated';

export function getStoredProducts(): Product[] {
  if (typeof window === 'undefined') return INITIAL_PRODUCTS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PRODUCTS;
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed as Product[] : INITIAL_PRODUCTS;
  } catch (error) {
    console.error('Error reading cached products from localStorage', error);
    return INITIAL_PRODUCTS;
  }
}

export function saveStoredProducts(products: Product[]) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    window.dispatchEvent(new CustomEvent(PRODUCTS_UPDATED_EVENT, { detail: products }));
  } catch (error) {
    console.error('Error caching products in localStorage', error);
  }
}

export async function fetchProducts(): Promise<Product[]> {
  try {
    const response = await fetch('/api/products', { cache: 'no-store' });
    if (!response.ok) throw new Error(`Products API returned ${response.status}.`);
    const products = await response.json() as Product[];
    saveStoredProducts(products);
    return products;
  } catch (error) {
    console.error('Could not load products from Supabase; using cached products.', error);
    return getStoredProducts();
  }
}

async function updateProducts(
  method: 'POST' | 'PUT' | 'DELETE',
  body: object,
  fallback: (current: Product[]) => Product[],
): Promise<boolean> {
  try {
    const response = await fetch('/api/products', {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!response.ok) {
      const message = await response.json().catch(() => ({})) as { error?: string };
      if (response.status < 500) throw new Error(message.error || `Product API returned ${response.status}.`);
      throw new TypeError(message.error || `Product API returned ${response.status}.`);
    }
    await fetchProducts();
    return true;
  } catch (error) {
    if (!(error instanceof TypeError)) throw error;
    console.error('Could not save product to Supabase; saving locally instead.', error);
    saveStoredProducts(fallback(getStoredProducts()));
    return false;
  }
}

export function addProduct(product: Product) {
  return updateProducts('POST', { product }, (current) => [product, ...current]);
}

export function updateProduct(product: Product) {
  return updateProducts('PUT', { product }, (current) =>
    current.map((item) => item.id === product.id ? product : item),
  );
}

export function deleteProduct(productId: string) {
  return updateProducts('DELETE', { id: productId }, (current) =>
    current.filter((product) => product.id !== productId),
  );
}

export function resetToDefaultProducts() {
  return updateProducts('POST', { action: 'reset' }, () => INITIAL_PRODUCTS);
}

export { PRODUCTS_UPDATED_EVENT };
