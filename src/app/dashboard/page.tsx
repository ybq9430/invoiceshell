'use client';
export const dynamic = 'force-dynamic';

import { useEffect, useState } from 'react';
import { DollarSign, FileText, Users, TrendingUp, Clock, ArrowUpRight } from 'lucide-react';
import StatCard from '@/components/StatCard';
import { formatCurrency, formatDate, getStatusColor, getStatusLabel } from '@/lib/utils';

export default function DashboardPage() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    fetch('/api/stats').then(r => r.json()).then(setStats);
  }, []);

  if (!stats) return <div className="animate-pulse space-y-6"><div className="h-32 bg-gray-200 rounded-xl" /><div className="h-64 bg-gray-200 rounded-xl" /></div>;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">仪表盘</h1>
        <p className="text-gray-500 mt-1">查看您的业务概况</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="总收入" value={stats.totalRevenue} icon={DollarSign} color="text-green-600" />
        <StatCard title="待收款" value={stats.pendingAmount} icon={Clock} color="text-yellow-600" />
        <StatCard title="总支出" value={stats.totalExpenses} icon={TrendingUp} color="text-red-600" />
        <StatCard title="净利润" value={stats.netIncome} icon={ArrowUpRight} color="text-brand-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border p-6">
          <h2 className="text-lg font-semibold mb-4">最近发票</h2>
          {stats.recentInvoices.length === 0 ? (
            <p className="text-gray-400 text-sm">暂无发票</p>
          ) : (
            <div className="space-y-3">
              {stats.recentInvoices.map((inv: any) => (
                <div key={inv.id} className="flex items-center justify-between py-2 border-b last:border-0">
                  <div>
                    <p className="font-medium text-sm">{inv.invoice_number}</p>
                    <p className="text-xs text-gray-500">{inv.client_name || '无客户'}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-sm">{formatCurrency(inv.total)}</p>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${getStatusColor(inv.status)}`}>
                      {getStatusLabel(inv.status)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl border p-6">
          <h2 className="text-lg font-semibold mb-4">月度收入</h2>
          {stats.monthlyRevenue.length === 0 ? (
            <p className="text-gray-400 text-sm">暂无收入数据</p>
          ) : (
            <div className="space-y-3">
              {stats.monthlyRevenue.map((m: any) => (
                <div key={m.month} className="flex items-center justify-between py-2">
                  <span className="text-sm text-gray-600">{m.month}</span>
                  <span className="font-semibold">{formatCurrency(m.amount)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
