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
  const clients = db.prepare('SELECT * FROM clients WHERE user_id = ? ORDER BY created_at DESC').all(userId);
  return NextResponse.json(clients);
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: '未授权' }, { status: 401 });

  const db = getDb();
  const userId = (session.user as any).id;
  const body = await req.json();
  const id = uuid();

  db.prepare('INSERT INTO clients (id, user_id, name, email, phone, address, company, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
    .run(id, userId, body.name, body.email, body.phone, body.address, body.company, body.notes);

  return NextResponse.json({ id });
}
