import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import getDb from '@/lib/db';

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: '未授权' }, { status: 401 });

  const db = getDb();
  const userId = (session.user as any).id;

  const totalRevenue = db.prepare("SELECT COALESCE(SUM(total), 0) as v FROM invoices WHERE user_id = ? AND status = 'paid'").get(userId) as any;
  const pendingAmount = db.prepare("SELECT COALESCE(SUM(total), 0) as v FROM invoices WHERE user_id = ? AND status IN ('sent', 'overdue')").get(userId) as any;
  const totalExpenses = db.prepare('SELECT COALESCE(SUM(amount), 0) as v FROM expenses WHERE user_id = ?').get(userId) as any;
  const invoiceCount = db.prepare('SELECT COUNT(*) as v FROM invoices WHERE user_id = ?').get(userId) as any;
  const clientCount = db.prepare('SELECT COUNT(*) as v FROM clients WHERE user_id = ?').get(userId) as any;

  const monthlyRevenue = db.prepare(`
    SELECT strftime('%Y-%m', paid_at) as month, SUM(total) as amount
    FROM invoices WHERE user_id = ? AND status = 'paid' AND paid_at IS NOT NULL
    GROUP BY month ORDER BY month DESC LIMIT 12
  `).all(userId);

  const recentInvoices = db.prepare(`
    SELECT i.*, c.name as client_name FROM invoices i
    LEFT JOIN clients c ON i.client_id = c.id
    WHERE i.user_id = ? ORDER BY i.created_at DESC LIMIT 5
  `).all(userId);

  return NextResponse.json({
    totalRevenue: totalRevenue.v,
    pendingAmount: pendingAmount.v,
    totalExpenses: totalExpenses.v,
    netIncome: totalRevenue.v - totalExpenses.v,
    invoiceCount: invoiceCount.v,
    clientCount: clientCount.v,
    monthlyRevenue,
    recentInvoices,
  });
}
