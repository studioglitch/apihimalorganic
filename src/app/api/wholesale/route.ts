import { NextRequest, NextResponse } from 'next/server';
import { ADMIN_SESSION_COOKIE, isValidAdminSession } from '@/lib/admin-session';
import { createPublicSupabaseClient, createServiceSupabaseClient } from '@/lib/supabase';

export const runtime = 'nodejs';

interface WholesaleSubmission {
  shopName: string;
  ownerName: string;
  location: string;
  phone: string;
  categories: string[];
  monthlyVolume: string;
  notes?: string;
}

function isWholesaleSubmission(value: unknown): value is WholesaleSubmission {
  if (!value || typeof value !== 'object') return false;
  const lead = value as Partial<WholesaleSubmission>;
  return typeof lead.shopName === 'string' && lead.shopName.trim().length > 0 && lead.shopName.length <= 160 &&
    typeof lead.ownerName === 'string' && lead.ownerName.trim().length > 0 && lead.ownerName.length <= 160 &&
    typeof lead.location === 'string' && lead.location.length <= 160 &&
    typeof lead.phone === 'string' && lead.phone.trim().length > 0 && lead.phone.length <= 50 &&
    Array.isArray(lead.categories) && lead.categories.length > 0 && lead.categories.length <= 30 &&
    lead.categories.every((category) => typeof category === 'string' && category.length <= 120) &&
    typeof lead.monthlyVolume === 'string' && lead.monthlyVolume.length <= 100 &&
    (lead.notes === undefined || (typeof lead.notes === 'string' && lead.notes.length <= 1000));
}

export async function POST(request: NextRequest) {
  let submitted: unknown;
  try {
    submitted = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid wholesale enquiry.' }, { status: 400 });
  }
  if (!isWholesaleSubmission(submitted)) {
    return NextResponse.json({ error: 'Complete the required wholesale enquiry details.' }, { status: 400 });
  }

  try {
    const client = createPublicSupabaseClient();
    const { error } = await client.from('wholesale_leads').insert({
      shop_name: submitted.shopName.trim(),
      owner_name: submitted.ownerName.trim(),
      location: submitted.location.trim(),
      phone: submitted.phone.trim(),
      categories: submitted.categories,
      monthly_volume: submitted.monthlyVolume.trim(),
      notes: submitted.notes?.trim() ?? '',
    });
    if (error) throw error;
    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error('POST /api/wholesale failed', error);
    return NextResponse.json({ error: 'Wholesale enquiry could not be saved.' }, { status: 503 });
  }
}

export async function GET(request: NextRequest) {
  if (!isValidAdminSession(request.cookies.get(ADMIN_SESSION_COOKIE)?.value)) {
    return NextResponse.json({ error: 'Admin authentication required.' }, { status: 401 });
  }
  try {
    const client = createServiceSupabaseClient();
    const { data, error } = await client
      .from('wholesale_leads')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return NextResponse.json(data ?? []);
  } catch (error) {
    console.error('GET /api/wholesale failed', error);
    return NextResponse.json({ error: 'Wholesale enquiries could not be loaded.' }, { status: 503 });
  }
}
