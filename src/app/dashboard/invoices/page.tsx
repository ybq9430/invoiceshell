'use client';
import { useEffect, useState } from 'react';
import { Plus, FileText, Trash2, Send, CheckCircle, Eye } from 'lucide-react';
import Button from '@/components/Button';
import Modal from '@/components/Modal';
import Input from '@/components/Input';
import { formatCurrency, formatDate, getStatusColor, getStatusLabel, generateInvoiceNumber } from '@/lib/utils';

export default function InvoicesPage() {
  const [invoices, setInvoices] = useState<any[]>([]);
  const [clients, setClients] = useState<any[]>([]);
  const [showNew, setShowNew] = useState(false);
  const [showDetail, setShowDetail] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    client_id: '', issue_date: new Date().toISOString().split('T')[0],
    due_date: new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
    tax_rate: 0, discount: 0, notes: '',
    items: [{ description: '', quantity: 1, unit_price: 0 }],
  });

  const load = () => {
    Promise.all([fetch('/api/invoices').then(r => r.json()), fetch('/api/clients').then(r => r.json())])
      .then(([inv, cli]) => { setInvoices(inv); setClients(cli); setLoading(false); });
  };
  useEffect(() => { load(); }, []);

  const addItem = () => setForm(f => ({ ...f, items: [...f.items, { description: '', quantity: 1, unit_price: 0 }] }));
  const removeItem = (i: number) => setForm(f => ({ ...f, items: f.items.filter((_, idx) => idx !== i) }));
  const updateItem = (i: number, field: string, value: any) => {
    setForm(f => ({ ...f, items: f.items.map((item, idx) => idx === i ? { ...item, [field]: value } : item) }));
  };

  const subtotal = form.items.reduce((s, i) => s + i.quantity * i.unit_price, 0);
  const tax = subtotal * (form.tax_rate / 100);
  const total = subtotal + tax - form.discount;

  const handleCreate = async () => {
    const res = await fetch('/api/invoices', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    if (res.ok) { setShowNew(false); load(); setForm({ client_id: '', issue_date: new Date().toISOString().split('T')[0], due_date: new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0], tax_rate: 0, discount: 0, notes: '', items: [{ description: '', quantity: 1, unit_price: 0 }] }); }
  };

  const updateStatus = async (id: string, status: string) => {
    await fetch(`/api/invoices/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status }) });
    load();
    if (showDetail?.id === id) setShowDetail(null);
  };

  const deleteInvoice = async (id: string) => {
    if (!confirm('确定删除？')) return;
    await fetch(`/api/invoices/${id}`, { method: 'DELETE' });
    load();
  };

  const viewInvoice = async (id: string) => {
    const res = await fetch(`/api/invoices/${id}`);
    const data = await res.json();
    setShowDetail(data);
  };

  if (loading) return <div className="animate-pulse space-y-4"><div className="h-12 bg-gray-200 rounded-xl" /><div className="h-64 bg-gray-200 rounded-xl" /></div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">发票管理</h1>
          <p className="text-gray-500 mt-1">管理您的所有发票</p>
        </div>
        <Button onClick={() => setShowNew(true)}><Plus className="h-4 w-4" /> 创建发票</Button>
      </div>

      <div className="bg-white rounded-xl border overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">发票号</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">客户</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">金额</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">状态</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">到期日</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {invoices.length === 0 ? (
              <tr><td colSpan={6} className="px-6 py-12 text-center text-gray-400">暂无发票，点击上方按钮创建</td></tr>
            ) : invoices.map(inv => (
              <tr key={inv.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-medium">{inv.invoice_number}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{inv.client_name || '-'}</td>
                <td className="px-6 py-4 text-sm font-semibold">{formatCurrency(inv.total)}</td>
                <td className="px-6 py-4"><span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(inv.status)}`}>{getStatusLabel(inv.status)}</span></td>
                <td className="px-6 py-4 text-sm text-gray-600">{formatDate(inv.due_date)}</td>
                <td className="px-6 py-4 text-right space-x-2">
                  <button onClick={() => viewInvoice(inv.id)} className="p-1 hover:bg-gray-100 rounded" title="查看"><Eye className="h-4 w-4 text-gray-500" /></button>
                  {inv.status === 'draft' && <button onClick={() => updateStatus(inv.id, 'sent')} className="p-1 hover:bg-blue-50 rounded" title="发送"><Send className="h-4 w-4 text-blue-500" /></button>}
                  {inv.status === 'sent' && <button onClick={() => updateStatus(inv.id, 'paid')} className="p-1 hover:bg-green-50 rounded" title="标记已付"><CheckCircle className="h-4 w-4 text-green-500" /></button>}
                  <button onClick={() => deleteInvoice(inv.id)} className="p-1 hover:bg-red-50 rounded" title="删除"><Trash2 className="h-4 w-4 text-red-500" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Create Invoice Modal */}
      <Modal open={showNew} onClose={() => setShowNew(false)} title="创建发票">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">客户</label>
            <select value={form.client_id} onChange={e => setForm(f => ({ ...f, client_id: e.target.value }))} className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm">
              <option value="">选择客户（可选）</option>
              {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="开票日期" type="date" value={form.issue_date} onChange={e => setForm(f => ({ ...f, issue_date: e.target.value }))} />
            <Input label="到期日期" type="date" value={form.due_date} onChange={e => setForm(f => ({ ...f, due_date: e.target.value }))} />
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700">项目明细</label>
            {form.items.map((item, i) => (
              <div key={i} className="flex gap-2 items-end">
                <div className="flex-1">
                  <Input placeholder="描述" value={item.description} onChange={e => updateItem(i, 'description', e.target.value)} />
                </div>
                <div className="w-20">
                  <Input type="number" placeholder="数量" value={item.quantity} onChange={e => updateItem(i, 'quantity', +e.target.value)} />
                </div>
                <div className="w-28">
                  <Input type="number" placeholder="单价" value={item.unit_price} onChange={e => updateItem(i, 'unit_price', +e.target.value)} />
                </div>
                {form.items.length > 1 && <button onClick={() => removeItem(i)} className="p-2 text-red-500 hover:bg-red-50 rounded">✕</button>}
              </div>
            ))}
            <Button variant="outline" size="sm" onClick={addItem}>+ 添加项目</Button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input label="税率 (%)" type="number" value={form.tax_rate} onChange={e => setForm(f => ({ ...f, tax_rate: +e.target.value }))} />
            <Input label="折扣" type="number" value={form.discount} onChange={e => setForm(f => ({ ...f, discount: +e.target.value }))} />
          </div>

          <div className="bg-gray-50 rounded-lg p-4 text-sm space-y-1">
            <div className="flex justify-between"><span>小计</span><span>{formatCurrency(subtotal)}</span></div>
            <div className="flex justify-between"><span>税额</span><span>{formatCurrency(tax)}</span></div>
            {form.discount > 0 && <div className="flex justify-between text-red-600"><span>折扣</span><span>-{formatCurrency(form.discount)}</span></div>}
            <div className="flex justify-between font-bold text-base border-t pt-2"><span>总计</span><span>{formatCurrency(total)}</span></div>
          </div>

          <Input label="备注" value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} placeholder="可选备注信息" />

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" onClick={() => setShowNew(false)}>取消</Button>
            <Button onClick={handleCreate}>创建发票</Button>
          </div>
        </div>
      </Modal>

      {/* Invoice Detail Modal */}
      <Modal open={!!showDetail} onClose={() => setShowDetail(null)} title={`发票 ${showDetail?.invoice_number || ''}`}>
        {showDetail && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div><span className="text-gray-500">客户：</span>{showDetail.client_name || '无'}</div>
              <div><span className="text-gray-500">状态：</span><span className={`px-2 py-0.5 rounded-full text-xs ${getStatusColor(showDetail.status)}`}>{getStatusLabel(showDetail.status)}</span></div>
              <div><span className="text-gray-500">开票日期：</span>{formatDate(showDetail.issue_date)}</div>
              <div><span className="text-gray-500">到期日期：</span>{formatDate(showDetail.due_date)}</div>
            </div>

            <div className="border rounded-lg overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-gray-50"><tr><th className="px-3 py-2 text-left">描述</th><th className="px-3 py-2 text-right">数量</th><th className="px-3 py-2 text-right">单价</th><th className="px-3 py-2 text-right">金额</th></tr></thead>
                <tbody className="divide-y">
                  {showDetail.items?.map((item: any) => (
                    <tr key={item.id}><td className="px-3 py-2">{item.description}</td><td className="px-3 py-2 text-right">{item.quantity}</td><td className="px-3 py-2 text-right">{formatCurrency(item.unit_price)}</td><td className="px-3 py-2 text-right">{formatCurrency(item.amount)}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 text-sm space-y-1">
              <div className="flex justify-between"><span>小计</span><span>{formatCurrency(showDetail.subtotal)}</span></div>
              <div className="flex justify-between"><span>税额</span><span>{formatCurrency(showDetail.tax_amount)}</span></div>
              {showDetail.discount > 0 && <div className="flex justify-between text-red-600"><span>折扣</span><span>-{formatCurrency(showDetail.discount)}</span></div>}
              <div className="flex justify-between font-bold text-base border-t pt-2"><span>总计</span><span>{formatCurrency(showDetail.total)}</span></div>
            </div>

            {showDetail.notes && <p className="text-sm text-gray-500">备注：{showDetail.notes}</p>}
          </div>
        )}
      </Modal>
    </div>
  );
}
