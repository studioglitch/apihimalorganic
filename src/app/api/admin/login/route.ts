import { NextRequest, NextResponse } from 'next/server';
import { ADMIN_SESSION_COOKIE, createAdminSession, credentialsMatch } from '@/lib/admin-session';

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  let body: { username?: unknown; password?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  if (typeof process.env.ADMIN_USERNAME !== 'string' || !process.env.ADMIN_USERNAME ||
      typeof process.env.ADMIN_PASSWORD !== 'string' || !process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: 'Admin credentials are not configured on the server.' }, { status: 503 });
  }
  if (typeof body.username !== 'string' || typeof body.password !== 'string' ||
      !credentialsMatch(body.username, body.password)) {
    return NextResponse.json({ error: 'Invalid username or password.' }, { status: 401 });
  }

  try {
    const response = NextResponse.json({ success: true });
    response.cookies.set(ADMIN_SESSION_COOKIE, createAdminSession(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/',
      maxAge: 60 * 60 * 8,
    });
    return response;
  } catch (error) {
    console.error('POST /api/admin/login failed', error);
    return NextResponse.json({ error: 'Admin login could not be completed.' }, { status: 500 });
  }
}
