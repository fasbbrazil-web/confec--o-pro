'use client';

import { 
  TrendingUp, 
  TrendingDown, 
  Wallet, 
  ArrowUpRight, 
  ArrowDownRight, 
  Calendar, 
  Download,
  PieChart as PieChartIcon,
  BarChart3
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const data = [
  { name: 'Jan', receita: 45000, despesa: 32000 },
  { name: 'Fev', receita: 52000, despesa: 35000 },
  { name: 'Mar', receita: 48000, despesa: 31000 },
  { name: 'Abr', receita: 61000, despesa: 42000 },
  { name: 'Mai', receita: 55000, despesa: 38000 },
  { name: 'Jun', receita: 67000, despesa: 45000 },
];

const pieData = [
  { name: 'Tecidos', value: 45 },
  { name: 'Mão de Obra', value: 30 },
  { name: 'Encargos', value: 15 },
  { name: 'Outros', value: 10 },
];

const COLORS = ['#2563eb', '#10b981', '#f59e0b', '#64748b'];

const transactions = [
  { id: 1, desc: 'Venda Lote #1024 - Riachuelo', type: 'receita', value: 'R$ 12.450,00', date: 'Hoje, 14:20' },
  { id: 2, desc: 'Pagamento Fornecedor Tecidos Brasil', type: 'despesa', value: 'R$ 4.200,00', date: 'Hoje, 10:15' },
  { id: 3, desc: 'Venda Lote #1022 - Renner', type: 'receita', value: 'R$ 8.900,00', date: 'Ontem' },
  { id: 4, desc: 'Manutenção Preventiva Maquinário', type: 'despesa', value: 'R$ 850,00', date: 'Ontem' },
];

export default function FinanceiroPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">Painel Financeiro</h1>
          <p className="text-sm sm:text-base text-slate-500">Visão consolidada de receitas, despesas e lucratividade.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <button className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-50">
            <Calendar size={18} />
            Junho 2024
          </button>
          <button className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:bg-blue-700">
            <Download size={18} />
            Relatório
          </button>
        </div>
      </div>

      {/* Main Stats */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">Faturamento Total</p>
            <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
              <TrendingUp size={20} />
            </div>
          </div>
          <h3 className="mt-4 text-3xl font-black text-slate-900">R$ 328.450,00</h3>
          <div className="mt-4 flex items-center gap-2 text-sm font-bold text-emerald-600">
            <ArrowUpRight size={16} />
            +12.5% <span className="text-xs font-medium text-slate-400">vs. mês anterior</span>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">Despesas Operacionais</p>
            <div className="rounded-lg bg-red-50 p-2 text-red-600">
              <TrendingDown size={20} />
            </div>
          </div>
          <h3 className="mt-4 text-3xl font-black text-slate-900">R$ 192.120,00</h3>
          <div className="mt-4 flex items-center gap-2 text-sm font-bold text-red-600">
            <ArrowDownRight size={16} />
            +4.2% <span className="text-xs font-medium text-slate-400">vs. mês anterior</span>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl bg-slate-900 p-6 text-white shadow-xl"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-400">Lucro Líquido</p>
            <div className="rounded-lg bg-blue-600/20 p-2 text-blue-400">
              <Wallet size={20} />
            </div>
          </div>
          <h3 className="mt-4 text-3xl font-black">R$ 136.330,00</h3>
          <div className="mt-4 flex items-center gap-2 text-sm font-bold text-blue-400">
            Margem: 41.5% <span className="text-xs font-medium text-slate-500">Meta: 35%</span>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Cash Flow Chart */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="font-bold text-slate-900">Fluxo de Caixa (Semestral)</h3>
            <div className="flex gap-4">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <span className="h-2 w-2 rounded-full bg-blue-600"></span> Receita
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <span className="h-2 w-2 rounded-full bg-slate-200"></span> Despesa
              </div>
            </div>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="receita" fill="#2563eb" radius={[4, 4, 0, 0]} barSize={24} />
                <Bar dataKey="despesa" fill="#e2e8f0" radius={[4, 4, 0, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Expense Breakdown */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="mb-6 font-bold text-slate-900">Composição de Custos</h3>
          <div className="flex h-72 items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-3">
              {pieData.map((item, i) => (
                <div key={item.name} className="flex items-center gap-3">
                  <span className="h-3 w-3 rounded-full" style={{ backgroundColor: COLORS[i] }}></span>
                  <span className="text-xs font-medium text-slate-600">{item.name}</span>
                  <span className="text-xs font-bold text-slate-900">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 p-6">
          <h3 className="font-bold text-slate-900">Transações Recentes</h3>
        </div>
        <div className="divide-y divide-slate-100">
          {transactions.map((t) => (
            <div key={t.id} className="flex items-center justify-between p-6 transition-colors hover:bg-slate-50/50">
              <div className="flex items-center gap-4">
                <div className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-xl",
                  t.type === 'receita' ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"
                )}>
                  {t.type === 'receita' ? <ArrowUpRight size={20} /> : <ArrowDownRight size={20} />}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">{t.desc}</p>
                  <p className="text-xs text-slate-400">{t.date}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={cn(
                  "text-sm font-black",
                  t.type === 'receita' ? "text-emerald-600" : "text-red-600"
                )}>
                  {t.type === 'receita' ? '+' : '-'} {t.value}
                </p>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Confirmado</p>
              </div>
            </div>
          ))}
        </div>
        <div className="border-t border-slate-100 p-4 text-center">
          <button className="text-xs font-bold text-blue-600 hover:underline">Ver Extrato Completo</button>
        </div>
      </div>
    </div>
  );
}
