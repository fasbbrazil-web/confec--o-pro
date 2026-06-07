'use client';

import { Plus, Download, Search, Edit, AlertTriangle, Package, TrendingUp, Truck, Coins, X, Loader2, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';
import DeleteConfirmationModal from '@/components/DeleteConfirmationModal';

interface Material {
  id: string;
  name: string;
  category: string;
  qty: number;
  unit: string;
  status: string;
  statusColor: string;
  color: string;
}

export default function EstoquePage() {
  const [materials, setMaterials] = useState<Material[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMaterial, setEditingMaterial] = useState<Material | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    category: 'Tecidos',
    qty: 0,
    unit: 'Metros',
    color: 'bg-blue-600',
  });

  const [filter, setFilter] = useState('Todos');
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [materialToDelete, setMaterialToDelete] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    fetchMaterials();
  }, []);

  const filteredMaterials = materials.filter(material => 
    filter === 'Todos' || material.category === filter
  );

  const totalPages = Math.ceil(filteredMaterials.length / itemsPerPage);
  const paginatedMaterials = filteredMaterials.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const fetchMaterials = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/estoque');
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      const data = await res.json();
      setMaterials(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Erro ao buscar materiais:', error);
      setMaterials([]);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (material?: Material) => {
    if (material) {
      setEditingMaterial(material);
      setFormData({
        name: material.name,
        category: material.category,
        qty: material.qty,
        unit: material.unit,
        color: material.color,
      });
    } else {
      setEditingMaterial(null);
      setFormData({
        name: '',
        category: 'Tecidos',
        qty: 0,
        unit: 'Metros',
        color: 'bg-blue-600',
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    let status = 'Disponível';
    let statusColor = 'emerald';
    
    if (formData.qty === 0) {
      status = 'Esgotado';
      statusColor = 'red';
    } else if (formData.qty < 20) {
      status = 'Baixo Estoque';
      statusColor = 'amber';
    }

    const payload = {
      ...formData,
      status,
      statusColor,
    };

    try {
      if (editingMaterial) {
        await fetch(`/api/estoque/${editingMaterial.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      } else {
        await fetch('/api/estoque', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      }
      setIsModalOpen(false);
      fetchMaterials();
    } catch (error) {
      console.error('Erro ao salvar material:', error);
    }
  };

  const handleDelete = async (id: string) => {
    setMaterialToDelete(id);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!materialToDelete) return;
    try {
      await fetch(`/api/estoque/${materialToDelete}`, { method: 'DELETE' });
      fetchMaterials();
    } catch (error) {
      console.error('Erro ao excluir material:', error);
    } finally {
      setMaterialToDelete(null);
    }
  };

  const stats = [
    { label: 'Total de Itens', value: materials.length.toString(), change: '+3.2% este mês', icon: Package, color: 'text-blue-600' },
    { label: 'Estoque Crítico', value: materials.filter(m => m.qty < 20).length.toString(), change: 'Necessita reposição', icon: AlertTriangle, color: 'text-amber-500' },
    { label: 'Valor em Estoque', value: 'R$ 68,4k', change: 'Valor contábil atual', icon: Coins, color: 'text-slate-400' },
    { label: 'Pedidos Pendentes', value: '08', change: 'Previsão: 3 dias', icon: Truck, color: 'text-blue-500' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">Gestão de Matéria-Prima</h1>
          <p className="text-sm sm:text-base text-slate-500">Controle de tecidos, linhas e aviamentos para produção.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <button className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50">
            <Download size={18} />
            Exportar PDF
          </button>
          <button 
            onClick={() => handleOpenModal()}
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-blue-700 shadow-sm"
          >
            <Plus size={18} />
            Novo Material
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">{stat.label}</p>
              <stat.icon className={stat.color} size={20} />
            </div>
            <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
            <p className={cn(
              "flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider",
              stat.color
            )}>
              {stat.change}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Table Container */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 p-6">
          <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0 w-full sm:w-auto scrollbar-hide">
            {['Todos', 'Tecidos', 'Aviamentos', 'Linhas'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={cn(
                  "whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                  filter === cat ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <span className="text-sm text-slate-500 whitespace-nowrap">Filtrar por Status:</span>
            <select className="flex-1 sm:flex-none rounded-lg border-slate-200 bg-slate-50 text-sm focus:ring-blue-600">
              <option>Todos os Status</option>
              <option>Estoque Normal</option>
              <option>Estoque Baixo</option>
              <option>Sem Estoque</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50/50 text-[10px] font-bold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-6 py-4">Material</th>
                <th className="px-6 py-4">Categoria</th>
                <th className="px-6 py-4">Quantidade</th>
                <th className="px-6 py-4">Unid.</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center gap-2 text-slate-400">
                      <Loader2 className="animate-spin" size={24} />
                      <span className="text-sm font-medium">Carregando estoque...</span>
                    </div>
                  </td>
                </tr>
              ) : paginatedMaterials.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                    Nenhum material encontrado.
                  </td>
                </tr>
              ) : (
                paginatedMaterials.map((mat, i) => (
                  <motion.tr
                    key={mat.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="transition-colors hover:bg-slate-50/50"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={cn("h-10 w-10 shrink-0 rounded-lg opacity-40", mat.color)}></div>
                        <div>
                          <p className="font-semibold text-slate-900">{mat.name}</p>
                          <p className="text-xs text-slate-500">REF: {mat.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">{mat.category}</td>
                    <td className={cn("px-6 py-4 font-medium", mat.qty === 0 ? "text-red-600" : mat.qty < 20 ? "text-amber-600" : "text-slate-900")}>
                      {mat.qty}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500">{mat.unit}</td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "rounded-full px-2.5 py-1 text-[10px] font-bold uppercase",
                        mat.statusColor === 'emerald' && "bg-emerald-100 text-emerald-700",
                        mat.statusColor === 'amber' && "bg-amber-100 text-amber-700",
                        mat.statusColor === 'red' && "bg-red-100 text-red-700",
                      )}>
                        {mat.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button 
                          onClick={() => handleOpenModal(mat)}
                          className="rounded-lg p-2 text-slate-400 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                        >
                          <Edit size={18} />
                        </button>
                        <button 
                          onClick={() => handleDelete(mat.id)}
                          className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600 transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between border-t border-slate-200 bg-slate-50/30 px-6 py-4 gap-4">
          <p className="text-sm text-slate-500 text-center sm:text-left">
            Mostrando <span className="font-semibold text-slate-900">{paginatedMaterials.length}</span> de <span className="font-semibold text-slate-900">{filteredMaterials.length}</span> itens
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
              Próximo
            </button>
          </div>
        </div>
      </div>

      {/* Alerts */}
      <div className="space-y-4">
        <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900">
          <AlertTriangle className="text-amber-500" size={20} />
          Alertas de Reabastecimento
        </h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {materials.filter(m => m.qty < 20 && m.qty > 0).map(m => (
            <div key={m.id} className="flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4">
              <Package className="text-amber-600" size={20} />
              <div>
                <p className="text-sm font-bold text-amber-800">Estoque Baixo: {m.name}</p>
                <p className="mt-1 text-xs text-amber-700">O estoque atual ({m.qty} {m.unit.toLowerCase()}) está abaixo da reserva mínima de segurança.</p>
                <button className="mt-2 text-xs font-bold text-amber-900 underline underline-offset-2">Gerar pedido de compra</button>
              </div>
            </div>
          ))}
          {materials.filter(m => m.qty === 0).map(m => (
            <div key={m.id} className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4">
              <AlertTriangle className="text-red-600" size={20} />
              <div>
                <p className="text-sm font-bold text-red-800">Item Esgotado: {m.name}</p>
                <p className="mt-1 text-xs text-red-700">Este item é necessário para as próximas ordens de produção.</p>
                <button className="mt-2 text-xs font-bold text-red-900 underline underline-offset-2">Urgência: Comprar agora</button>
              </div>
            </div>
          ))}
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
                  {editingMaterial ? 'Editar Material' : 'Novo Material'}
                </h2>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-lg p-2 text-slate-400 hover:bg-slate-50 hover:text-slate-900"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Nome do Material</label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500/50"
                    placeholder="Ex: Algodão Premium Azul"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Categoria</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500/50"
                    >
                      <option value="Tecidos">Tecidos</option>
                      <option value="Aviamentos">Aviamentos</option>
                      <option value="Linhas">Linhas</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Unidade</label>
                    <select
                      value={formData.unit}
                      onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                      className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500/50"
                    >
                      <option value="Metros">Metros</option>
                      <option value="Unid.">Unid.</option>
                      <option value="Cones">Cones</option>
                      <option value="Kg">Kg</option>
                    </select>
                  </div>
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
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Cor de Identificação</label>
                    <select
                      value={formData.color}
                      onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                      className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500/50"
                    >
                      <option value="bg-blue-600">Azul</option>
                      <option value="bg-red-500">Vermelho</option>
                      <option value="bg-emerald-500">Verde</option>
                      <option value="bg-amber-500">Amarelo</option>
                      <option value="bg-indigo-300">Lilás</option>
                      <option value="bg-black">Preto</option>
                      <option value="bg-slate-200">Cinza</option>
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
                    {editingMaterial ? 'Salvar Alterações' : 'Adicionar Material'}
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
        title="Excluir Material"
        message="Tem certeza que deseja excluir este material do estoque?"
        itemName={materials.find(m => m.id === materialToDelete)?.name}
      />
    </div>
  );
}
