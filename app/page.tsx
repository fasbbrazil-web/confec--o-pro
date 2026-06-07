'use client';

import { 
  ClipboardList, 
  Settings2, 
  CheckCircle2, 
  TrendingUp,
  Factory,
  Package,
  FileText,
  Users,
  UserRound,
  CalendarDays,
  Wallet,
  ArrowUpRight,
  Eye,
  LayoutDashboard,
  Loader2
} from 'lucide-react';
import { motion } from 'motion/react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';

export default function Dashboard() {
  const [stats, setStats] = useState({
    orders: 0,
    materials: 0,
    clients: 0,
    employees: 0,
    diarias: 0,
    fichas: 0,
  });
  const [recentOrders, setRecentOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);
      try {
        const endpoints = [
          '/api/ordens',
          '/api/estoque',
          '/api/clientes',
          '/api/funcionarios',
          '/api/diarias',
          '/api/fichas',
        ];

        const responses = await Promise.all(endpoints.map(url => fetch(url)));
        
        const data = await Promise.all(responses.map(async (res) => {
          if (!res.ok) {
            const errorText = await res.text();
            console.error(`API Error (${res.url}):`, errorText);
            return [];
          }
          try {
            return await res.json();
          } catch (e) {
            console.error(`JSON Parse Error (${res.url}):`, e);
            return [];
          }
        }));

        const [orders, materials, clients, employees, diarias, fichas] = data;

        setStats({
          orders: Array.isArray(orders) ? orders.length : 0,
          materials: Array.isArray(materials) ? materials.length : 0,
          clients: Array.isArray(clients) ? clients.length : 0,
          employees: Array.isArray(employees) ? employees.length : 0,
          diarias: Array.isArray(diarias) ? diarias.length : 0,
          fichas: Array.isArray(fichas) ? fichas.length : 0,
        });

        if (Array.isArray(orders)) {
          setRecentOrders(orders.slice(0, 3));
        }
      } catch (error) {
        console.error('Erro ao buscar dados do dashboard:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const kpis = [
    {
      label: 'Ordens de Produção Ativas',
      value: stats.orders.toString(),
      change: '+5.2%',
      trend: 'up',
      icon: ClipboardList,
      color: 'text-blue-600',
      bg: 'bg-blue-50'
    },
    {
      label: 'Fichas Técnicas',
      value: stats.fichas.toString(),
      change: 'Catálogo Ativo',
      trend: 'up',
      icon: FileText,
      color: 'text-orange-600',
      bg: 'bg-orange-50'
    },
    {
      label: 'Total de Funcionários',
      value: stats.employees.toString(),
      change: 'Equipe Completa',
      trend: 'up',
      icon: UserRound,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50'
    }
  ];

  const modules = [
    { icon: Factory, label: 'Ordens de Produção', href: '/ordens' },
    { icon: Package, label: 'Estoque de Insumos', href: '/estoque' },
    { icon: FileText, label: 'Ficha Técnica', href: '/fichas' },
    { icon: Users, label: 'Clientes', href: '/clientes' },
    { icon: UserRound, label: 'Funcionários', href: '/funcionarios' },
    { icon: CalendarDays, label: 'Controle de Diárias', href: '/diarias' },
    { icon: Wallet, label: 'Painel Financeiro', href: '/financeiro' },
    { icon: TrendingUp, label: 'Relatório de Lucros', href: '/relatorios' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Painel de Controle</h1>
          <p className="text-slate-500">Gestão operacional da linha fitness — Monitoramento em tempo real</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50">
            Exportar Dados
          </button>
          <Link href="/ordens" className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 shadow-sm">
            Nova Ordem de Produção
          </Link>
        </div>
      </div>

      {loading ? (
        <div className="flex h-64 items-center justify-center">
          <Loader2 className="animate-spin text-blue-600" size={40} />
        </div>
      ) : (
        <>
          {/* KPIs */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {kpis.map((kpi, index) => (
              <motion.div
                key={kpi.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">{kpi.label}</p>
                    <h3 className="mt-1 text-3xl font-bold text-slate-900">{kpi.value}</h3>
                  </div>
                  <div className={cn("rounded-lg p-2", kpi.bg, kpi.color)}>
                    <kpi.icon size={24} />
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <span className={cn(
                    "flex items-center text-sm font-bold",
                    kpi.trend === 'up' ? "text-emerald-500" : "text-orange-500"
                  )}>
                    {kpi.trend === 'up' && <ArrowUpRight size={14} className="mr-1" />}
                    {kpi.change}
                  </span>
                  <span className="text-xs text-slate-400">
                    {kpi.trend === 'up' ? "vs. semana anterior" : "Manutenção preventiva"}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Modules Grid */}
          <div className="space-y-4">
            <h2 className="flex items-center gap-2 font-bold text-slate-900">
              <LayoutDashboard size={20} className="text-blue-600" />
              Módulos do Sistema
            </h2>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {modules.map((mod) => (
                <Link
                  key={mod.label}
                  href={mod.href}
                  className="group flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-6 transition-all hover:border-blue-600 hover:shadow-md"
                >
                  <div className="mb-3 rounded-lg bg-slate-50 p-3 text-slate-600 transition-colors group-hover:bg-blue-50 group-hover:text-blue-600">
                    <mod.icon size={24} />
                  </div>
                  <span className="text-center text-sm font-semibold text-slate-700 group-hover:text-slate-900">
                    {mod.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Production Chart Placeholder */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-6 flex items-center justify-between">
                <h3 className="font-bold text-slate-900">Status de Produção (Semanal)</h3>
                <select className="rounded border-slate-200 bg-slate-50 px-2 py-1 text-xs">
                  <option>Últimos 7 dias</option>
                  <option>Últimos 30 dias</option>
                </select>
              </div>
              <div className="flex h-64 items-end justify-between gap-2 px-2">
                {[60, 85, 75, 95, 80, 40, 20].map((val, i) => (
                  <div key={i} className="flex flex-1 flex-col items-center gap-2">
                    <div className="relative flex w-full flex-col justify-end overflow-hidden rounded-t-lg bg-blue-100" style={{ height: '100%' }}>
                      <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: `${val}%` }}
                        transition={{ duration: 1, delay: i * 0.1 }}
                        className="w-full rounded-t-lg bg-blue-600"
                      />
                    </div>
                    <span className="text-[10px] font-medium text-slate-500">
                      {['SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB', 'DOM'][i]}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex gap-4">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-blue-600"></span>
                  <span className="text-xs font-medium text-slate-500">Concluído</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-blue-100"></span>
                  <span className="text-xs font-medium text-slate-500">Meta</span>
                </div>
              </div>
            </div>

            {/* Mix Production */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="mb-6 font-bold text-slate-900">Mix de Produção Atual</h3>
              <div className="space-y-6">
                {[
                  { label: 'Leggings de Alta Compressão', value: 45 },
                  { label: 'Tops de Sustentação', value: 30 },
                  { label: 'Camisetas Dry-Fit', value: 15 },
                  { label: 'Outros (Bermudas/Acessórios)', value: 10 },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="mb-1 flex justify-between text-sm">
                      <span className="text-slate-600">{item.label}</span>
                      <span className="font-semibold">{item.value}%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-100">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${item.value}%` }}
                        transition={{ duration: 1 }}
                        className="h-full rounded-full bg-blue-600"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Priority Orders Table */}
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-200 p-6">
              <h3 className="font-bold text-slate-900">Ordens Prioritárias</h3>
              <Link href="/ordens" className="text-sm font-semibold text-blue-600 hover:underline">
                Ver todas
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    <th className="px-6 py-4">ID Ordem</th>
                    <th className="px-6 py-4">Produto</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Qtd</th>
                    <th className="px-6 py-4">Data</th>
                    <th className="px-6 py-4">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="transition-colors hover:bg-slate-50/50">
                      <td className="px-6 py-4 text-sm font-medium text-slate-900">#{order.id}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{order.product}</td>
                      <td className="px-6 py-4">
                        <span className={cn(
                          "rounded-full px-2.5 py-1 text-[10px] font-bold uppercase",
                          order.status === 'Costura' && "bg-blue-100 text-blue-700",
                          order.status === 'Corte' && "bg-amber-100 text-amber-700",
                          order.status === 'Acabamento' && "bg-emerald-100 text-emerald-700",
                        )}>
                          {order.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">{order.qty}</td>
                      <td className="px-6 py-4 text-sm text-slate-500">{new Date(order.createdAt).toLocaleDateString()}</td>
                      <td className="px-6 py-4">
                        <Link href="/ordens" className="text-slate-400 hover:text-blue-600">
                          <Eye size={18} />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
