'use client';

import { 
  TrendingUp, 
  Search, 
  Filter, 
  Download, 
  ChevronRight, 
  ArrowUpRight, 
  ArrowDownRight,
  Target,
  Zap,
  Award
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

const reports = [
  { id: '#1024', client: 'Riachuelo', product: 'Camiseta Básica', qty: 150, cost: 'R$ 2.450,00', revenue: 'R$ 4.800,00', profit: 'R$ 2.350,00', margin: '48.9%' },
  { id: '#1025', client: 'Renner', product: 'Calça Jeans Slim', qty: 80, cost: 'R$ 3.800,00', revenue: 'R$ 7.200,00', profit: 'R$ 3.400,00', margin: '47.2%' },
  { id: '#1026', client: 'C&A', product: 'Jaqueta Corta-Vento', qty: 50, cost: 'R$ 2.100,00', revenue: 'R$ 4.500,00', profit: 'R$ 2.400,00', margin: '53.3%' },
  { id: '#1027', client: 'Hering', product: 'Polo Piquet', qty: 120, cost: 'R$ 1.950,00', revenue: 'R$ 3.600,00', profit: 'R$ 1.650,00', margin: '45.8%' },
  { id: '#1028', client: 'Marisa', product: 'Vestido Midi', qty: 45, cost: 'R$ 1.200,00', revenue: 'R$ 2.400,00', profit: 'R$ 1.200,00', margin: '50.0%' },
];

export default function RelatoriosPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">Relatório de Lucros</h1>
          <p className="text-sm sm:text-base text-slate-500">Análise detalhada de rentabilidade por lote e cliente.</p>
        </div>
        <button className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:bg-blue-700">
          <Download size={18} />
          Exportar
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <Target size={20} />
          </div>
          <p className="text-sm font-medium text-slate-500">Margem Média Geral</p>
          <h3 className="mt-1 text-3xl font-black text-slate-900">49.2%</h3>
          <p className="mt-2 text-xs text-emerald-600 font-bold">+2.1% acima da meta</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Zap size={20} />
          </div>
          <p className="text-sm font-medium text-slate-500">Pedido Mais Rentável</p>
          <h3 className="mt-1 text-xl font-bold text-slate-900">Jaqueta Corta-Vento</h3>
          <p className="mt-2 text-xs text-blue-600 font-bold">Margem de 53.3%</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
            <Award size={20} />
          </div>
          <p className="text-sm font-medium text-slate-500">Melhor Cliente (Margem)</p>
          <h3 className="mt-1 text-xl font-bold text-slate-900">C&A Modas</h3>
          <p className="mt-2 text-xs text-amber-600 font-bold">Fidelidade Nível Ouro</p>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-b border-slate-200 p-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Buscar por cliente ou produto..."
              className="w-full rounded-lg border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-500/50"
            />
          </div>
          <button className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50">
            <Filter size={16} />
            Filtros
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                <th className="px-6 py-4">Pedido</th>
                <th className="px-6 py-4">Cliente / Produto</th>
                <th className="px-6 py-4">Qtd</th>
                <th className="px-6 py-4">Custo Total</th>
                <th className="px-6 py-4">Receita</th>
                <th className="px-6 py-4">Lucro</th>
                <th className="px-6 py-4">Margem</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {reports.map((rep, i) => (
                <motion.tr
                  key={rep.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="transition-colors hover:bg-slate-50/50"
                >
                  <td className="px-6 py-4 font-mono text-sm font-bold text-blue-600">{rep.id}</td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold text-slate-900">{rep.client}</p>
                    <p className="text-xs text-slate-500">{rep.product}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{rep.qty}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{rep.cost}</td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-900">{rep.revenue}</td>
                  <td className="px-6 py-4 text-sm font-black text-emerald-600">{rep.profit}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-12 rounded-full bg-slate-100">
                        <div className="h-full rounded-full bg-emerald-500" style={{ width: rep.margin }}></div>
                      </div>
                      <span className="text-xs font-black text-slate-900">{rep.margin}</span>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
