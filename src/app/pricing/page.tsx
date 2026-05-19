import Link from 'next/link';
import { Check, CreditCard, ArrowLeft } from 'lucide-react';

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center">
          <Link href="/" className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
            <ArrowLeft className="h-4 w-4" /> 返回首页
          </Link>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-20">
        <h1 className="text-4xl font-bold text-center">选择您的方案</h1>
        <p className="text-gray-500 text-center mt-4 text-lg">从免费开始，随时升级</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          {[
            { name: '免费版', price: '¥0', features: ['5 张发票/月', '10 个客户', '20 条支出记录', '基础报表'], cta: '免费开始', popular: false },
            { name: '专业版', price: '¥49', features: ['无限发票', '无限客户', '无限支出记录', 'PDF 导出', '高级报表', '邮件发送'], cta: '选择专业版', popular: true },
            { name: '企业版', price: '¥149', features: ['所有专业版功能', '多用户协作', 'API 接口', '自定义品牌', '专属客服', '数据迁移服务'], cta: '选择企业版', popular: false },
          ].map(({ name, price, features, cta, popular }) => (
            <div key={name} className={`bg-white rounded-xl border-2 p-8 ${popular ? 'border-brand-600 relative shadow-lg' : 'border-gray-200'}`}>
              {popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-600 text-white text-xs px-3 py-1 rounded-full">最受欢迎</span>}
              <h3 className="text-xl font-bold">{name}</h3>
              <div className="mt-4">
                <span className="text-4xl font-bold">{price}</span>
                <span className="text-gray-500">/月</span>
              </div>
              <ul className="mt-6 space-y-3">
                {features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-600"><Check className="h-4 w-4 text-green-500 flex-shrink-0" />{f}</li>
                ))}
              </ul>
              <Link href="/register" className={`block mt-8 text-center py-3 rounded-lg font-medium transition ${popular ? 'bg-brand-600 text-white hover:bg-brand-700' : 'bg-gray-100 text-gray-900 hover:bg-gray-200'}`}>
                {cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
