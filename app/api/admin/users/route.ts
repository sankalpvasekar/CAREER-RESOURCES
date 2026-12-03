import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { verifyToken } from '@/lib/jwt';

export async function GET(req: NextRequest) {
  try {
    const token = req.cookies.get('auth_token')?.value;
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const payload = verifyToken(token);
    if (!payload || !payload.isAdmin) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

    // Fetch all users along with their latest purchase if any
    const users = await query(`
      SELECT u.id, u.name, u.email, u.is_admin, u.payment_done, u.created_at,
             p.payment_id, p.amount, p.created_at as purchase_date
      FROM users u
      LEFT JOIN purchases p ON u.id = p.user_id
      ORDER BY u.created_at DESC
    `);

    return NextResponse.json({ success: true, users });
  } catch (err: any) {
    console.error('Fetch Users Error:', err);
    return NextResponse.json({ error: err.message || 'Server error' }, { status: 500 });
  }
}
