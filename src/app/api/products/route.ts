import { NextRequest, NextResponse } from 'next/server';
import { isValidAdminSession, ADMIN_SESSION_COOKIE } from '@/lib/admin-session';
import { initialProductRows, ProductRow, productToRow, rowToProduct } from '@/lib/product-mapping';
import { createPublicSupabaseClient, createServiceSupabaseClient } from '@/lib/supabase';
import { Product } from '@/types/product';

export const runtime = 'nodejs';

function isProduct(value: unknown): value is Product {
  if (!value || typeof value !== 'object') return false;
  const product = value as Partial<Product>;
  return typeof product.id === 'string' &&
    typeof product.nameEn === 'string' &&
    typeof product.nameNe === 'string' &&
    typeof product.category === 'string' &&
    typeof product.price === 'number' && Number.isFinite(product.price) && product.price >= 0 &&
    typeof product.weight === 'string' &&
    typeof product.image === 'string' &&
    typeof product.originEn === 'string' &&
    typeof product.originNe === 'string' &&
    typeof product.descriptionEn === 'string' &&
    typeof product.descriptionNe === 'string' &&
    ['In Stock', 'Seasonal', 'Pre-order'].includes(product.availability ?? '');
}

function isAdmin(request: NextRequest) {
  return isValidAdminSession(request.cookies.get(ADMIN_SESSION_COOKIE)?.value);
}

function errorResponse(message: string, status = 500) {
  return NextResponse.json({ error: message }, { status });
}

export async function GET(request: NextRequest) {
  try {
    const service = createServiceSupabaseClient();
    const { count, error: countError } = await service
      .from('products')
      .select('id', { count: 'exact', head: true });
    if (countError) throw countError;

    if (count === 0) {
      const { error: seedError } = await service
        .from('products')
        .upsert(initialProductRows(), { onConflict: 'slug', ignoreDuplicates: true });
      if (seedError) throw seedError;
    }

    const admin = isAdmin(request);
    const client = admin ? service : createPublicSupabaseClient();
    let query = client.from('products').select('*').order('created_at', { ascending: true });
    if (!admin) query = query.eq('is_active', true);
    const { data, error } = await query;
    if (error) throw error;

    return NextResponse.json(((data ?? []) as ProductRow[]).map(rowToProduct));
  } catch (error) {
    console.error('GET /api/products failed', error);
    return errorResponse('Products could not be loaded. Check Supabase configuration and database availability.', 503);
  }
}

export async function POST(request: NextRequest) {
  if (!isAdmin(request)) return errorResponse('Admin authentication required.', 401);

  try {
    const body = await request.json() as { action?: string; product?: unknown };
    const service = createServiceSupabaseClient();

    if (body.action === 'reset') {
      const { error: deleteError } = await service
        .from('products')
        .delete()
        .not('id', 'is', null);
      if (deleteError) throw deleteError;
      const { error } = await service.from('products').insert(initialProductRows());
      if (error) throw error;
      return NextResponse.json({ success: true });
    }

    if (!isProduct(body.product)) return errorResponse('Invalid product data.', 400);
    const { error } = await service.from('products').insert(productToRow(body.product));
    if (error) throw error;
    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error('POST /api/products failed', error);
    return errorResponse('Product could not be saved.', 500);
  }
}

export async function PUT(request: NextRequest) {
  if (!isAdmin(request)) return errorResponse('Admin authentication required.', 401);

  try {
    const body = await request.json() as { product?: unknown };
    if (!isProduct(body.product)) return errorResponse('Invalid product data.', 400);
    const service = createServiceSupabaseClient();
    const { data, error } = await service
      .from('products')
      .update(productToRow(body.product))
      .eq('slug', body.product.id)
      .select('id');
    if (error) throw error;
    if (!data?.length) return errorResponse('Product not found.', 404);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('PUT /api/products failed', error);
    return errorResponse('Product could not be updated.', 500);
  }
}

export async function DELETE(request: NextRequest) {
  if (!isAdmin(request)) return errorResponse('Admin authentication required.', 401);

  try {
    const body = await request.json() as { id?: unknown };
    if (typeof body.id !== 'string' || !body.id) return errorResponse('A product id is required.', 400);
    const service = createServiceSupabaseClient();
    const { data, error } = await service.from('products').delete().eq('slug', body.id).select('id');
    if (error) throw error;
    if (!data?.length) return errorResponse('Product not found.', 404);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('DELETE /api/products failed', error);
    return errorResponse('Product could not be deleted.', 500);
  }
}
