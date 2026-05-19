'use client';
import { useEffect, useState } from 'react';
import { Plus, Trash2, Receipt } from 'lucide-react';
import Button from '@/components/Button';
import Modal from '@/components/Modal';
import Input from '@/components/Input';
import { formatCurrency, formatDate } from '@/lib/utils';

const CATEGORIES = ['办公费用', '交通出行', '餐饮招待', '软件订阅', '硬件设备', '营销推广', '外包服务', '其他'];

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState<any[]>([]);
  const [showNew, setShowNew] = useState(false);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ category: '办公费用', description: '', amount: 0, date: new Date().toISOString().split('T')[0] });

  const load = () => fetch('/api/expenses').then(r => r.json()).then(d => { setExpenses(d); setLoading(false); });
  useEffect(() => { load(); }, []);

  const total = expenses.reduce((s, e) => s + e.amount, 0);

  const handleCreate = async () => {
    if (!form.amount) return alert('请输入金额');
    const res = await fetch('/api/expenses', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    if (res.ok) { setShowNew(false); load(); setForm({ category: '办公费用', description: '', amount: 0, date: new Date().toISOString().split('T')[0] }); }
  };

  const deleteExpense = async (id: string) => {
    if (!confirm('确定删除？')) return;
    await fetch(`/api/expenses/${id}`, { method: 'DELETE' });
    load();
  };

  if (loading) return <div className="animate-pulse"><div className="h-64 bg-gray-200 rounded-xl" /></div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">支出管理</h1>
          <p className="text-gray-500 mt-1">追踪您的业务支出</p>
        </div>
        <Button onClick={() => setShowNew(true)}><Plus className="h-4 w-4" /> 记录支出</Button>
      </div>

      <div className="bg-white rounded-xl border p-6">
        <p className="text-sm text-gray-500">总支出</p>
        <p className="text-3xl font-bold text-red-600">{formatCurrency(total)}</p>
      </div>

      <div className="bg-white rounded-xl border overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">日期</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">分类</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">描述</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">金额</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {expenses.length === 0 ? (
              <tr><td colSpan={5} className="px-6 py-12 text-center text-gray-400">暂无支出记录</td></tr>
            ) : expenses.map(e => (
              <tr key={e.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm">{formatDate(e.date)}</td>
                <td className="px-6 py-4"><span className="text-xs bg-gray-100 px-2 py-1 rounded-full">{e.category}</span></td>
                <td className="px-6 py-4 text-sm text-gray-600">{e.description || '-'}</td>
                <td className="px-6 py-4 text-sm font-semibold text-right">{formatCurrency(e.amount)}</td>
                <td className="px-6 py-4 text-right"><button onClick={() => deleteExpense(e.id)} className="p-1 hover:bg-red-50 rounded"><Trash2 className="h-4 w-4 text-red-400" /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={showNew} onClose={() => setShowNew(false)} title="记录支出">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">分类</label>
            <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm">
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <Input label="描述" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="支出描述" />
          <Input label="金额 *" type="number" value={form.amount || ''} onChange={e => setForm(f => ({ ...f, amount: +e.target.value }))} placeholder="0.00" />
          <Input label="日期" type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} />
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" onClick={() => setShowNew(false)}>取消</Button>
            <Button onClick={handleCreate}>保存</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
