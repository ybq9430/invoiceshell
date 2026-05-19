'use client';
import { useEffect, useState } from 'react';
import { Plus, Trash2, Users } from 'lucide-react';
import Button from '@/components/Button';
import Modal from '@/components/Modal';
import Input from '@/components/Input';

export default function ClientsPage() {
  const [clients, setClients] = useState<any[]>([]);
  const [showNew, setShowNew] = useState(false);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '', company: '', notes: '' });

  const load = () => fetch('/api/clients').then(r => r.json()).then(d => { setClients(d); setLoading(false); });
  useEffect(() => { load(); }, []);

  const handleCreate = async () => {
    if (!form.name) return alert('请输入客户名称');
    const res = await fetch('/api/clients', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    if (res.ok) { setShowNew(false); load(); setForm({ name: '', email: '', phone: '', address: '', company: '', notes: '' }); }
  };

  const deleteClient = async (id: string) => {
    if (!confirm('确定删除此客户？')) return;
    await fetch(`/api/clients/${id}`, { method: 'DELETE' });
    load();
  };

  if (loading) return <div className="animate-pulse"><div className="h-64 bg-gray-200 rounded-xl" /></div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">客户管理</h1>
          <p className="text-gray-500 mt-1">管理您的客户信息</p>
        </div>
        <Button onClick={() => setShowNew(true)}><Plus className="h-4 w-4" /> 添加客户</Button>
      </div>

      {clients.length === 0 ? (
        <div className="bg-white rounded-xl border p-12 text-center">
          <Users className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">暂无客户，点击上方按钮添加</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {clients.map(c => (
            <div key={c.id} className="bg-white rounded-xl border p-5">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold">{c.name}</h3>
                  {c.company && <p className="text-sm text-gray-500">{c.company}</p>}
                </div>
                <button onClick={() => deleteClient(c.id)} className="p-1 hover:bg-red-50 rounded"><Trash2 className="h-4 w-4 text-red-400" /></button>
              </div>
              <div className="mt-3 space-y-1 text-sm text-gray-600">
                {c.email && <p>📧 {c.email}</p>}
                {c.phone && <p>📱 {c.phone}</p>}
                {c.address && <p>📍 {c.address}</p>}
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={showNew} onClose={() => setShowNew(false)} title="添加客户">
        <div className="space-y-4">
          <Input label="客户名称 *" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="输入客户名称" />
          <Input label="邮箱" type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="email@example.com" />
          <Input label="电话" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="联系电话" />
          <Input label="公司" value={form.company} onChange={e => setForm(f => ({ ...f, company: e.target.value }))} placeholder="公司名称" />
          <Input label="地址" value={form.address} onChange={e => setForm(f => ({ ...f, address: e.target.value }))} placeholder="详细地址" />
          <Input label="备注" value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} placeholder="可选备注" />
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" onClick={() => setShowNew(false)}>取消</Button>
            <Button onClick={handleCreate}>添加客户</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
