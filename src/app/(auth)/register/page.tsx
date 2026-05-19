'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Button from '@/components/Button';
import Input from '@/components/Input';
import { CreditCard } from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) { setError('两次密码不一致'); return; }
    if (form.password.length < 6) { setError('密码至少6位'); return; }

    setLoading(true);
    const res = await fetch('/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: form.name, email: form.email, password: form.password }),
    });

    const data = await res.json();
    if (!res.ok) {
      setError(data.error);
      setLoading(false);
    } else {
      router.push('/login?registered=1');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <CreditCard className="h-10 w-10 text-brand-600" />
            <span className="text-2xl font-bold">InvoiceShell</span>
          </Link>
          <p className="text-gray-500 mt-2">创建您的账户</p>
        </div>

        <div className="bg-white rounded-xl border p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg">{error}</div>}
            <Input label="姓名" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required placeholder="您的姓名" />
            <Input label="邮箱" type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required placeholder="your@email.com" />
            <Input label="密码" type="password" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} required placeholder="至少6位" />
            <Input label="确认密码" type="password" value={form.confirm} onChange={e => setForm(f => ({ ...f, confirm: e.target.value }))} required placeholder="再次输入密码" />
            <Button type="submit" loading={loading} className="w-full">注册</Button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            已有账户？ <Link href="/login" className="text-brand-600 hover:underline font-medium">立即登录</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
