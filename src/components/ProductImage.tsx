'use client';

import Image from 'next/image';
import { Product, ProductCategory } from '@/types/product';
import { useState } from 'react';

const productEmoji: Record<ProductCategory, string> = {
  fruits: '🍎',
  vegetables: '🥬',
  himalayan: '🍯',
  organic_foods: '🥣',
  ayurvedic: '🌿',
  pulses_grains: '🫘',
  herbs_spices: '🌶️',
};

interface ProductImageProps {
  product: Pick<Product, 'image' | 'nameEn' | 'category'>;
  sizes: string;
  className: string;
}

export default function ProductImage({ product, sizes, className }: ProductImageProps) {
  const [failedSource, setFailedSource] = useState('');
  const showFallback = !product.image || failedSource === product.image;

  if (showFallback) {
    return (
      <div
        role="img"
        aria-label={product.nameEn}
        className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#244C38] to-[#63845A]"
      >
        <span aria-hidden="true" className="text-6xl drop-shadow-sm">{productEmoji[product.category]}</span>
      </div>
    );
  }

  return (
    <Image
      src={product.image}
      alt={product.nameEn}
      fill
      sizes={sizes}
      unoptimized
      className={className}
      onError={() => setFailedSource(product.image)}
    />
  );
}
