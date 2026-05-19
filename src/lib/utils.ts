import { clsx, type ClassValue } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatCurrency(amount: number, currency = 'CNY') {
  return new Intl.NumberFormat('zh-CN', { style: 'currency', currency }).format(amount);
}

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString('zh-CN');
}

export function generateInvoiceNumber() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const rand = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `INV-${y}${m}-${rand}`;
}

export function getStatusColor(status: string) {
  const map: Record<string, string> = {
    draft: 'bg-gray-100 text-gray-700',
    sent: 'bg-blue-100 text-blue-700',
    paid: 'bg-green-100 text-green-700',
    overdue: 'bg-red-100 text-red-700',
    cancelled: 'bg-yellow-100 text-yellow-700',
  };
  return map[status] || 'bg-gray-100 text-gray-700';
}

export function getStatusLabel(status: string) {
  const map: Record<string, string> = {
    draft: '草稿',
    sent: '已发送',
    paid: '已付款',
    overdue: '逾期',
    cancelled: '已取消',
  };
  return map[status] || status;
}

export const PLAN_LIMITS = {
  free: { invoices: 5, clients: 10, expenses: 20 },
  pro: { invoices: 999999, clients: 999999, expenses: 999999 },
  business: { invoices: 999999, clients: 999999, expenses: 999999 },
};
