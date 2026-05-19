import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import getDb from '@/lib/db';

export async function GET(req: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: '未授权' }, { status: 401 });

  const db = getDb();
  const userId = (session.user as any).id;
  const invoice = db.prepare(`
    SELECT i.*, c.name as client_name, c.email as client_email, c.address as client_address, c.company as client_company
    FROM invoices i LEFT JOIN clients c ON i.client_id = c.id
    WHERE i.id = ? AND i.user_id = ?
  `).get(params.id, userId) as any;

  if (!invoice) return NextResponse.json({ error: '发票不存在' }, { status: 404 });

  const items = db.prepare('SELECT * FROM invoice_items WHERE invoice_id = ?').all(params.id);
  return NextResponse.json({ ...invoice, items });
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: '未授权' }, { status: 401 });

  const db = getDb();
  const userId = (session.user as any).id;
  const body = await req.json();

  const invoice = db.prepare('SELECT * FROM invoices WHERE id = ? AND user_id = ?').get(params.id, userId);
  if (!invoice) return NextResponse.json({ error: '发票不存在' }, { status: 404 });

  if (body.status) {
    const updates: Record<string, string> = { status: body.status };
    if (body.status === 'paid') {
      db.prepare('UPDATE invoices SET status = ?, paid_at = CURRENT_TIMESTAMP WHERE id = ?').run(body.status, params.id);
    } else {
      db.prepare('UPDATE invoices SET status = ? WHERE id = ?').run(body.status, params.id);
    }
  }

  return NextResponse.json({ success: true });
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: '未授权' }, { status: 401 });

  const db = getDb();
  const userId = (session.user as any).id;
  db.prepare('DELETE FROM invoices WHERE id = ? AND user_id = ?').run(params.id, userId);
  return NextResponse.json({ success: true });
}
