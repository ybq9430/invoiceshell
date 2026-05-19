'use client';
import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Button from '@/components/Button';
import Input from '@/components/Input';
import { CreditCard } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const res = await signIn('credentials', { ...form, redirect: false });
    if (res?.error) {
      setError('邮箱或密码错误');
      setLoading(false);
    } else {
      router.push('/dashboard');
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
          <p className="text-gray-500 mt-2">登录您的账户</p>
        </div>

        <div className="bg-white rounded-xl border p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg">{error}</div>}
            <Input label="邮箱" type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required placeholder="your@email.com" />
            <Input label="密码" type="password" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} required placeholder="••••••••" />
            <Button type="submit" loading={loading} className="w-full">登录</Button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            还没有账户？ <Link href="/register" className="text-brand-600 hover:underline font-medium">立即注册</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
