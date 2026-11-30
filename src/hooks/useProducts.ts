'use client';

import { useState, useEffect } from 'react';
import { Product } from '@/types/product';
import { fetchProducts, getStoredProducts, PRODUCTS_UPDATED_EVENT } from '@/data/productStore';
import { INITIAL_PRODUCTS } from '@/data/products';

export function useProducts() {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);

  useEffect(() => {
    // Load persisted products after hydration; the server and initial client state must match.
    void fetchProducts().then(setProducts);

    // Listen to local update events (from Admin actions)
    const handleUpdate = (event: Event) => {
      const customEvent = event as CustomEvent<Product[]>;
      if (customEvent.detail) {
        setProducts(customEvent.detail);
      } else {
        setProducts(getStoredProducts());
      }
    };

    window.addEventListener(PRODUCTS_UPDATED_EVENT, handleUpdate);
    window.addEventListener('storage', handleUpdate);

    return () => {
      window.removeEventListener(PRODUCTS_UPDATED_EVENT, handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  return { products, isLoading: false };
}
