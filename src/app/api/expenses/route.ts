import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { v4 as uuid } from 'uuid';
import getDb from '@/lib/db';

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: '未授权' }, { status: 401 });

  const db = getDb();
  const userId = (session.user as any).id;
  const expenses = db.prepare('SELECT * FROM expenses WHERE user_id = ? ORDER BY date DESC').all(userId);
  return NextResponse.json(expenses);
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: '未授权' }, { status: 401 });

  const db = getDb();
  const userId = (session.user as any).id;
  const body = await req.json();
  const id = uuid();

  db.prepare('INSERT INTO expenses (id, user_id, category, description, amount, date) VALUES (?, ?, ?, ?, ?, ?)')
    .run(id, userId, body.category, body.description, body.amount, body.date);

  return NextResponse.json({ id });
}
