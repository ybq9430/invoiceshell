import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { v4 as uuid } from 'uuid';
import getDb from '@/lib/db';
import { generateInvoiceNumber, PLAN_LIMITS } from '@/lib/utils';

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: '未授权' }, { status: 401 });

  const db = getDb();
  const userId = (session.user as any).id;
  const invoices = db.prepare(`
    SELECT i.*, c.name as client_name FROM invoices i
    LEFT JOIN clients c ON i.client_id = c.id
    WHERE i.user_id = ? ORDER BY i.created_at DESC
  `).all(userId);

  return NextResponse.json(invoices);
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: '未授权' }, { status: 401 });

  const db = getDb();
  const userId = (session.user as any).id;

  const user = db.prepare('SELECT plan FROM users WHERE id = ?').get(userId) as any;
  const plan = user?.plan || 'free';
  const count = db.prepare('SELECT COUNT(*) as c FROM invoices WHERE user_id = ?').get(userId) as any;
  if (count.c >= PLAN_LIMITS[plan as keyof typeof PLAN_LIMITS].invoices) {
    return NextResponse.json({ error: '已达免费额度上限，请升级套餐' }, { status: 403 });
  }

  const body = await req.json();
  const id = uuid();
  const invoiceNumber = generateInvoiceNumber();
  const { client_id, issue_date, due_date, items, tax_rate = 0, discount = 0, notes } = body;

  const subtotal = items.reduce((sum: number, item: any) => sum + item.quantity * item.unit_price, 0);
  const tax_amount = subtotal * (tax_rate / 100);
  const total = subtotal + tax_amount - discount;

  db.prepare(`INSERT INTO invoices (id, user_id, client_id, invoice_number, status, issue_date, due_date, subtotal, tax_rate, tax_amount, discount, total, notes)
    VALUES (?, ?, ?, ?, 'draft', ?, ?, ?, ?, ?, ?, ?, ?)`).run(id, userId, client_id, invoiceNumber, issue_date, due_date, subtotal, tax_rate, tax_amount, discount, total, notes);

  const insertItem = db.prepare('INSERT INTO invoice_items (id, invoice_id, description, quantity, unit_price, amount) VALUES (?, ?, ?, ?, ?, ?)');
  for (const item of items) {
    insertItem.run(uuid(), id, item.description, item.quantity, item.unit_price, item.quantity * item.unit_price);
  }

  return NextResponse.json({ id, invoice_number: invoiceNumber, total });
}
