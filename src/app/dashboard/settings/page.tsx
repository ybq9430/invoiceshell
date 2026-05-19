'use client';
import { useSession } from 'next-auth/react';
import Button from '@/components/Button';
import Input from '@/components/Input';
import { Crown, Zap, Building2 } from 'lucide-react';

export default function SettingsPage() {
  const { data: session } = useSession();

  return (
    <div className="space-y-8 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold">设置</h1>
        <p className="text-gray-500 mt-1">管理您的账户和偏好</p>
      </div>

      <div className="bg-white rounded-xl border p-6 space-y-4">
        <h2 className="text-lg font-semibold">账户信息</h2>
        <Input label="邮箱" value={session?.user?.email || ''} disabled />
        <Input label="姓名" value={session?.user?.name || ''} disabled />
        <p className="text-xs text-gray-400">如需修改请联系客服</p>
      </div>

      <div className="bg-white rounded-xl border p-6 space-y-4">
        <h2 className="text-lg font-semibold">公司信息</h2>
        <Input label="公司名称" placeholder="您的公司名称" />
        <Input label="公司地址" placeholder="公司注册地址" />
        <Input label="联系电话" placeholder="客服电话" />
        <Button>保存信息</Button>
      </div>

      <div className="bg-white rounded-xl border p-6 space-y-6">
        <h2 className="text-lg font-semibold">套餐升级</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="border-2 border-brand-600 rounded-xl p-5 relative">
            <span className="absolute -top-3 left-4 bg-brand-600 text-white text-xs px-2 py-0.5 rounded-full">当前</span>
            <Crown className="h-8 w-8 text-gray-400 mb-3" />
            <h3 className="font-bold text-lg">免费版</h3>
            <p className="text-3xl font-bold mt-2">¥0<span className="text-sm font-normal text-gray-500">/月</span></p>
            <ul className="mt-4 space-y-2 text-sm text-gray-600">
              <li>✓ 5 张发票/月</li>
              <li>✓ 10 个客户</li>
              <li>✓ 基础报表</li>
            </ul>
          </div>

          <div className="border rounded-xl p-5 hover:border-brand-300 transition-colors">
            <Zap className="h-8 w-8 text-brand-600 mb-3" />
            <h3 className="font-bold text-lg">专业版</h3>
            <p className="text-3xl font-bold mt-2">¥49<span className="text-sm font-normal text-gray-500">/月</span></p>
            <ul className="mt-4 space-y-2 text-sm text-gray-600">
              <li>✓ 无限发票</li>
              <li>✓ 无限客户</li>
              <li>✓ PDF 导出</li>
              <li>✓ 高级报表</li>
              <li>✓ 邮件发送</li>
            </ul>
            <Button className="w-full mt-4" variant="outline">升级</Button>
          </div>

          <div className="border rounded-xl p-5 hover:border-brand-300 transition-colors">
            <Building2 className="h-8 w-8 text-purple-600 mb-3" />
            <h3 className="font-bold text-lg">企业版</h3>
            <p className="text-3xl font-bold mt-2">¥149<span className="text-sm font-normal text-gray-500">/月</span></p>
            <ul className="mt-4 space-y-2 text-sm text-gray-600">
              <li>✓ 所有专业版功能</li>
              <li>✓ 多用户协作</li>
              <li>✓ API 接口</li>
              <li>✓ 优先客服</li>
              <li>✓ 自定义品牌</li>
            </ul>
            <Button className="w-full mt-4" variant="outline">升级</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
