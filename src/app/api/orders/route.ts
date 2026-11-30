import { NextRequest, NextResponse } from 'next/server';
import { ADMIN_SESSION_COOKIE, isValidAdminSession } from '@/lib/admin-session';
import { ProductRow, rowToProduct } from '@/lib/product-mapping';
import { createPublicSupabaseClient, createServiceSupabaseClient } from '@/lib/supabase';

export const runtime = 'nodejs';

interface SubmittedItem {
  productId: string;
  quantity: number;
}

interface SubmittedOrder {
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  customerNotes?: string;
  items: SubmittedItem[];
}

function isSubmittedOrder(value: unknown): value is SubmittedOrder {
  if (!value || typeof value !== 'object') return false;
  const order = value as Partial<SubmittedOrder>;
  return typeof order.customerName === 'string' &&
    order.customerName.trim().length > 0 && order.customerName.length <= 160 &&
    typeof order.customerPhone === 'string' &&
    order.customerPhone.trim().length > 0 && order.customerPhone.length <= 50 &&
    typeof order.customerAddress === 'string' &&
    order.customerAddress.trim().length > 0 && order.customerAddress.length <= 500 &&
    (order.customerNotes === undefined ||
      (typeof order.customerNotes === 'string' && order.customerNotes.length <= 1000)) &&
    Array.isArray(order.items) &&
    order.items.length > 0 && order.items.length <= 50 &&
    order.items.every((item) =>
      Boolean(item) &&
      typeof item === 'object' &&
      typeof item.productId === 'string' &&
      item.productId.length > 0 &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0 &&
      item.quantity <= 99
    );
}

export async function POST(request: NextRequest) {
  let submitted: unknown;
  try {
    submitted = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid order request.' }, { status: 400 });
  }
  if (!isSubmittedOrder(submitted)) {
    return NextResponse.json({ error: 'Complete the required customer and item details.' }, { status: 400 });
  }

  try {
    const client = createPublicSupabaseClient();
    const slugs = [...new Set(submitted.items.map((item) => item.productId))];
    const { data: rows, error: productError } = await client
      .from('products')
      .select('*')
      .eq('is_active', true)
      .in('slug', slugs);
    if (productError) throw productError;
    const productRows = (rows ?? []) as ProductRow[];
    const productBySlug = new Map(productRows.map((row) => [row.slug, row]));
    if (productBySlug.size !== slugs.length) {
      return NextResponse.json({ error: 'One or more products are no longer available.' }, { status: 400 });
    }

    const items = submitted.items.map(({ productId, quantity }) => {
      const row = productBySlug.get(productId);
      if (!row) throw new Error('Requested product was not found.');
      const product = rowToProduct(row);
      return {
        product_id: row.id,
        slug: row.slug,
        name_en: product.nameEn,
        name_ne: product.nameNe,
        quantity,
        unit_price: product.price,
        weight: product.weight,
        line_total: product.price * quantity,
      };
    });
    const subtotal = items.reduce((sum, item) => sum + item.line_total, 0);
    const deliveryCharge = subtotal >= 3000 ? 0 : 100;
    const { error } = await client.from('orders').insert({
      customer_name: submitted.customerName.trim(),
      customer_phone: submitted.customerPhone.trim(),
      customer_address: submitted.customerAddress.trim(),
      customer_notes: submitted.customerNotes?.trim() ?? '',
      items,
      subtotal,
      delivery_charge: deliveryCharge,
      total: subtotal + deliveryCharge,
      payment_method: 'COD',
      status: 'new',
    });
    if (error) throw error;

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error('POST /api/orders failed', error);
    return NextResponse.json({ error: 'Order could not be saved.' }, { status: 503 });
  }
}

export async function GET(request: NextRequest) {
  if (!isValidAdminSession(request.cookies.get(ADMIN_SESSION_COOKIE)?.value)) {
    return NextResponse.json({ error: 'Admin authentication required.' }, { status: 401 });
  }
  try {
    const client = createServiceSupabaseClient();
    const { data, error } = await client.from('orders').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    return NextResponse.json(data ?? []);
  } catch (error) {
    console.error('GET /api/orders failed', error);
    return NextResponse.json({ error: 'Orders could not be loaded.' }, { status: 503 });
  }
}

export async function PATCH(request: NextRequest) {
  if (!isValidAdminSession(request.cookies.get(ADMIN_SESSION_COOKIE)?.value)) {
    return NextResponse.json({ error: 'Admin authentication required.' }, { status: 401 });
  }
  let body: { id?: unknown; status?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid status update.' }, { status: 400 });
  }
  if (typeof body.id !== 'string' ||
      !['confirmed', 'delivered', 'cancelled'].includes(String(body.status))) {
    return NextResponse.json({ error: 'A valid order id and status are required.' }, { status: 400 });
  }

  try {
    const client = createServiceSupabaseClient();
    const { data, error } = await client
      .from('orders')
      .update({ status: body.status })
      .eq('id', body.id)
      .select('id');
    if (error) throw error;
    if (!data?.length) return NextResponse.json({ error: 'Order not found.' }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('PATCH /api/orders failed', error);
    return NextResponse.json({ error: 'Order status could not be updated.' }, { status: 500 });
  }
}
