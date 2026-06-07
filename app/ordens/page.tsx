'use client';

import { Plus, Search, MoreVertical, Filter, Download, X, Loader2, Trash2, Edit2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';
import DeleteConfirmationModal from '@/components/DeleteConfirmationModal';

interface OrdemProducao {
  id: string;
  product: string;
  collection: string;
  grade: string;
  qty: number;
  status: 'Corte' | 'Costura' | 'CQ' | 'Acabamento';
  statusColor: 'amber' | 'blue' | 'purple' | 'emerald';
}

const filters = ['Todos', 'Corte', 'Costura', 'CQ', 'Acabamento'];

export default function OrdensPage() {
  const [orders, setOrders] = useState<OrdemProducao[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingOrder, setEditingOrder] = useState<OrdemProducao | null>(null);
  const [formData, setFormData] = useState({
    product: '',
    collection: '',
    grade: '',
    qty: 0,
    status: 'Corte' as OrdemProducao['status'],
  });

  const [filter, setFilter] = useState('Todos');
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [orderToDelete, setOrderToDelete] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    fetchOrders();
  }, []);

  const filteredOrders = orders.filter(order => 
    filter === 'Todos' || order.status === filter
  );

  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
  const paginatedOrders = filteredOrders.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/ordens');
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      const data = await res.json();
      setOrders(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Erro ao buscar ordens:', error);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (order?: OrdemProducao) => {
    if (order) {
      setEditingOrder(order);
      setFormData({
        product: order.product,
        collection: order.collection,
        grade: order.grade,
        qty: order.qty,
        status: order.status,
      });
    } else {
      setEditingOrder(null);
      setFormData({
        product: '',
        collection: '',
        grade: '',
        qty: 0,
        status: 'Corte',
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const statusColors: Record<string, string> = {
      'Corte': 'amber',
      'Costura': 'blue',
      'CQ': 'purple',
      'Acabamento': 'emerald'
    };

    const payload = {
      ...formData,
      statusColor: statusColors[formData.status]
    };

    try {
      if (editingOrder) {
        await fetch(`/api/ordens/${editingOrder.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      } else {
        await fetch('/api/ordens', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      }
      setIsModalOpen(false);
      fetchOrders();
    } catch (error) {
      console.error('Erro ao salvar ordem:', error);
    }
  };

  const handleDelete = async (id: string) => {
    setOrderToDelete(id);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!orderToDelete) return;
    try {
      await fetch(`/api/ordens/${orderToDelete}`, { method: 'DELETE' });
      fetchOrders();
    } catch (error) {
      console.error('Erro ao excluir ordem:', error);
    } finally {
      setOrderToDelete(null);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">Ordens de Produção</h1>
          <p className="text-sm sm:text-base text-slate-500">Gerencie o fluxo de trabalho da fábrica e o status de cada lote.</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-bold text-white transition-transform hover:scale-[1.02] active:scale-95 shadow-lg shadow-blue-600/20"
        >
          <Plus size={20} />
          <span>Nova Ordem</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors",
              filter === f 
                ? "bg-blue-600 text-white" 
                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            )}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Table Container */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="border-b border-slate-200 px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-500">ID</th>
                <th className="border-b border-slate-200 px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-500">Produto</th>
                <th className="border-b border-slate-200 px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-500">Grade (Tam/Cor)</th>
                <th className="border-b border-slate-200 px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-500">Qtd</th>
                <th className="border-b border-slate-200 px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-500">Status</th>
                <th className="border-b border-slate-200 px-6 py-4 text-right text-[10px] font-bold uppercase tracking-wider text-slate-500">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center gap-2 text-slate-400">
                      <Loader2 className="animate-spin" size={24} />
                      <span className="text-sm font-medium">Carregando ordens...</span>
                    </div>
                  </td>
                </tr>
              ) : paginatedOrders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                    Nenhuma ordem encontrada.
                  </td>
                </tr>
              ) : (
                paginatedOrders.map((order, index) => (
                  <motion.tr
                    key={order.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="transition-colors hover:bg-slate-50/50"
                  >
                    <td className="px-6 py-5 font-mono text-sm font-semibold text-blue-600">#{order.id}</td>
                    <td className="px-6 py-5">
                      <div className="text-sm font-bold text-slate-900">{order.product}</div>
                      <div className="text-xs text-slate-500">{order.collection}</div>
                    </td>
                    <td className="px-6 py-5 text-sm text-slate-600">{order.grade}</td>
                    <td className="px-6 py-5 text-sm text-slate-600">{order.qty}</td>
                    <td className="px-6 py-5">
                      <span className={cn(
                        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-bold uppercase",
                        order.statusColor === 'amber' && "bg-amber-100 text-amber-700",
                        order.statusColor === 'blue' && "bg-blue-100 text-blue-700",
                        order.statusColor === 'purple' && "bg-purple-100 text-purple-700",
                        order.statusColor === 'emerald' && "bg-emerald-100 text-emerald-700",
                      )}>
                        <span className={cn(
                          "h-1.5 w-1.5 rounded-full",
                          order.statusColor === 'amber' && "bg-amber-500",
                          order.statusColor === 'blue' && "bg-blue-500",
                          order.statusColor === 'purple' && "bg-purple-500",
                          order.statusColor === 'emerald' && "bg-emerald-500",
                        )}></span>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <div className="flex justify-end gap-2">
                        <button 
                          onClick={() => handleOpenModal(order)}
                          className="rounded-lg p-2 text-slate-400 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button 
                          onClick={() => handleDelete(order.id)}
                          className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="flex flex-col sm:flex-row items-center justify-between border-t border-slate-200 bg-slate-50/30 px-6 py-4 gap-4">
          <p className="text-sm text-slate-500 text-center sm:text-left">
            Exibindo <span className="font-bold">{paginatedOrders.length}</span> de <span className="font-bold">{filteredOrders.length}</span> ordens
          </p>
          <div className="flex gap-2 w-full sm:w-auto justify-center">
            <button 
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="flex-1 sm:flex-none rounded border border-slate-300 bg-white px-3 py-1 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-50 transition-colors"
            >
              Anterior
            </button>
            <div className="flex items-center px-2 text-xs font-bold text-slate-500">
              Página {currentPage} de {totalPages || 1}
            </div>
            <button 
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages || totalPages === 0}
              className="flex-1 sm:flex-none rounded border border-slate-300 bg-white px-3 py-1 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-50 transition-colors"
            >
              Próxima
            </button>
          </div>
        </div>
      </div>

      {/* Modal Form */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-100 p-6">
                <h2 className="text-xl font-bold text-slate-900">
                  {editingOrder ? 'Editar Ordem' : 'Nova Ordem de Produção'}
                </h2>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-lg p-2 text-slate-400 hover:bg-slate-50 hover:text-slate-900"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Produto</label>
                    <input
                      required
                      type="text"
                      value={formData.product}
                      onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                      className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500/50"
                      placeholder="Ex: Camiseta Básica"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Coleção</label>
                    <input
                      required
                      type="text"
                      value={formData.collection}
                      onChange={(e) => setFormData({ ...formData, collection: e.target.value })}
                      className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500/50"
                      placeholder="Ex: Verão 2024"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Grade (Tamanho / Cor)</label>
                  <input
                    required
                    type="text"
                    value={formData.grade}
                    onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                    className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500/50"
                    placeholder="Ex: P-M-G / Branco"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Quantidade</label>
                    <input
                      required
                      type="number"
                      value={formData.qty}
                      onChange={(e) => setFormData({ ...formData, qty: parseInt(e.target.value) })}
                      className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500/50"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Status Inicial</label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                      className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500/50"
                    >
                      <option value="Corte">Corte</option>
                      <option value="Costura">Costura</option>
                      <option value="CQ">CQ</option>
                      <option value="Acabamento">Acabamento</option>
                    </select>
                  </div>
                </div>

                <div className="mt-8 flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 rounded-lg border border-slate-200 bg-white py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="flex-1 rounded-lg bg-blue-600 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700"
                  >
                    {editingOrder ? 'Salvar Alterações' : 'Criar Ordem'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      <DeleteConfirmationModal 
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={confirmDelete}
        title="Excluir Ordem"
        message="Tem certeza que deseja excluir esta ordem de produção?"
        itemName={orders.find(o => o.id === orderToDelete)?.product}
      />
    </div>
  );
}
