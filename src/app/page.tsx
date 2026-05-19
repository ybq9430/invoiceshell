import Link from 'next/link';
import { CreditCard, FileText, Users, Receipt, BarChart3, Zap, Shield, Globe, ArrowRight, Check } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="border-b">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <CreditCard className="h-8 w-8 text-brand-600" />
            <span className="text-xl font-bold">InvoiceShell</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium text-gray-600 hover:text-gray-900">登录</Link>
            <Link href="/register" className="bg-brand-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-brand-700 transition">免费开始</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 py-24 text-center">
        <div className="inline-flex items-center gap-2 bg-brand-50 text-brand-700 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
          <Zap className="h-4 w-4" /> 专为自由职业者打造
        </div>
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
          轻松管理您的<br /><span className="text-brand-600">发票与收入</span>
        </h1>
        <p className="text-xl text-gray-500 mt-6 max-w-2xl mx-auto">
          一站式发票管理、客户管理、收支追踪平台。告别 Excel，让您的业务更专业、更高效。
        </p>
        <div className="flex items-center justify-center gap-4 mt-10">
          <Link href="/register" className="bg-brand-600 text-white px-8 py-3.5 rounded-lg text-lg font-medium hover:bg-brand-700 transition inline-flex items-center gap-2">
            免费开始使用 <ArrowRight className="h-5 w-5" />
          </Link>
          <Link href="#features" className="text-gray-600 px-6 py-3.5 rounded-lg text-lg font-medium hover:bg-gray-50 transition">
            了解更多
          </Link>
        </div>
        <p className="text-sm text-gray-400 mt-4">无需信用卡 · 免费开始 · 随时取消</p>
      </section>

      {/* Features */}
      <section id="features" className="bg-gray-50 py-24">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-4">强大功能，简单使用</h2>
          <p className="text-gray-500 text-center mb-16 max-w-xl mx-auto">我们把复杂的业务管理变得简单，让您专注于核心工作</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: FileText, title: '发票管理', desc: '一键创建专业发票，支持自定义模板、自动编号、状态跟踪' },
              { icon: Users, title: '客户管理', desc: '集中管理客户信息，快速创建发票，维护客户关系' },
              { icon: Receipt, title: '支出追踪', desc: '分类记录每笔支出，清晰了解资金流向' },
              { icon: BarChart3, title: '数据报表', desc: '可视化收入趋势、客户分析、利润报表' },
              { icon: Shield, title: '安全可靠', desc: '数据加密存储，定期备份，保障您的业务数据安全' },
              { icon: Globe, title: '随时随地', desc: '云端访问，多设备同步，随时随地管理业务' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white rounded-xl p-6 border hover:shadow-lg transition">
                <div className="bg-brand-50 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6 text-brand-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{title}</h3>
                <p className="text-gray-500 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-4">简单透明的定价</h2>
          <p className="text-gray-500 text-center mb-16">选择适合您的方案</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { name: '免费版', price: '¥0', period: '/月', features: ['5 张发票/月', '10 个客户', '基础报表', '邮件支持'], cta: '免费开始', popular: false },
              { name: '专业版', price: '¥49', period: '/月', features: ['无限发票', '无限客户', 'PDF 导出', '高级报表', '邮件发送', '优先支持'], cta: '升级专业版', popular: true },
              { name: '企业版', price: '¥149', period: '/月', features: ['所有专业版功能', '多用户协作', 'API 接口', '自定义品牌', '专属客服', '数据迁移'], cta: '升级企业版', popular: false },
            ].map(({ name, price, period, features, cta, popular }) => (
              <div key={name} className={`rounded-xl border-2 p-8 ${popular ? 'border-brand-600 relative' : 'border-gray-200'}`}>
                {popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-600 text-white text-xs px-3 py-1 rounded-full">最受欢迎</span>}
                <h3 className="text-xl font-bold">{name}</h3>
                <div className="mt-4">
                  <span className="text-4xl font-bold">{price}</span>
                  <span className="text-gray-500">{period}</span>
                </div>
                <ul className="mt-6 space-y-3">
                  {features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                      <Check className="h-4 w-4 text-green-500" />{f}
                    </li>
                  ))}
                </ul>
                <Link href="/register" className={`block mt-8 text-center py-3 rounded-lg font-medium transition ${popular ? 'bg-brand-600 text-white hover:bg-brand-700' : 'bg-gray-100 text-gray-900 hover:bg-gray-200'}`}>
                  {cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-600 py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white">准备好开始了吗？</h2>
          <p className="text-brand-100 mt-4 text-lg">加入数千名自由职业者，让业务管理变得简单</p>
          <Link href="/register" className="inline-flex items-center gap-2 bg-white text-brand-600 px-8 py-3.5 rounded-lg text-lg font-medium hover:bg-brand-50 transition mt-8">
            免费注册 <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <CreditCard className="h-6 w-6 text-brand-600" />
            <span className="font-bold">InvoiceShell</span>
          </div>
          <p className="text-sm text-gray-400">© 2024 InvoiceShell. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
