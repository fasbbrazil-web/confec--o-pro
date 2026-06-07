'use client';

import { 
  FileText, 
  Download, 
  ChevronRight, 
  Info, 
  Settings2, 
  Wallet, 
  Scissors, 
  Printer, 
  Package,
  TrendingUp,
  Plus,
  ArrowLeft,
  Trash2
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import DeleteConfirmationModal from '@/components/DeleteConfirmationModal';

const materials = [
  { name: 'Malha Algodão 30.1 Penteado', supplier: 'Tecidos Brasil', consumption: '0.45 kg', unitCost: 'R$ 52,00', total: 'R$ 23,40' },
  { name: 'Gola em Ribana 1x1', supplier: 'Ribatex Ltda', consumption: '0.05 kg', unitCost: 'R$ 48,00', total: 'R$ 2,40' },
  { name: 'Linha Poliester (Cone)', supplier: 'Aviamentos Fino', consumption: '0.01 un', unitCost: 'R$ 12,00', total: 'R$ 0,12' },
  { name: 'Etiqueta Tecida Gola', supplier: 'BrandMark', consumption: '1.00 un', unitCost: 'R$ 0,85', total: 'R$ 0,85' },
];

const processes = [
  { name: 'Corte Eletrônico', icon: Scissors, time: '04 min / un', cost: 'R$ 1,50' },
  { name: 'Costura Completa', icon: Settings2, time: '18 min / un', cost: 'R$ 8,20' },
  { name: 'Silk Screen (Peito)', icon: Printer, time: '1 cor - Base d\'água', cost: 'R$ 2,50' },
  { name: 'Acabamento e Dobra', icon: Package, time: 'Inclui passadoria e tag', cost: 'R$ 1,80' },
];

export default function FichaDetalhesPage() {
  const { id } = useParams();
  const router = useRouter();
  const [ficha, setFicha] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  useEffect(() => {
    const fetchFicha = async () => {
      try {
        const res = await fetch(`/api/fichas/${id}`);
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        const data = await res.json();
        setFicha(data);
      } catch (error) {
        console.error('Erro ao buscar ficha:', error);
        setFicha(null);
      } finally {
        setLoading(false);
      }
    };
    fetchFicha();
  }, [id]);

  const confirmDelete = async () => {
    try {
      await fetch(`/api/fichas/${id}`, { method: 'DELETE' });
      router.push('/fichas');
    } catch (error) {
      console.error('Erro ao excluir ficha:', error);
    }
  };

  if (loading) return <div className="flex h-96 items-center justify-center">Carregando...</div>;
  if (!ficha) return <div className="flex h-96 items-center justify-center">Ficha não encontrada.</div>;

  return (
    <div className="space-y-8">
      {/* Breadcrumb & Title */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Link href="/fichas" className="hover:text-blue-600 cursor-pointer">Fichas Técnicas</Link>
          <ChevronRight size={14} />
          <span className="font-medium text-slate-900">{ficha.name}</span>
        </div>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-black tracking-tight text-slate-900 lg:text-4xl">{ficha.name}</h1>
            <div className="flex items-center gap-3">
              <span className="rounded border border-blue-200 bg-blue-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-blue-600">Ref: {ficha.ref}</span>
              <span className={cn(
                "rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider",
                ficha.status === 'Ativo' ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-700"
              )}>
                {ficha.status}
              </span>
            </div>
          </div>
          <div className="flex gap-3">
            <Link href="/fichas" className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50">
              <ArrowLeft size={18} />
              Voltar
            </Link>
            <button 
              onClick={() => setIsDeleteModalOpen(true)}
              className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-bold text-red-600 hover:bg-red-100"
            >
              <Trash2 size={18} />
              Excluir
            </button>
            <button className="flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:bg-blue-700">
              <Download size={18} />
              Exportar PDF
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-200 overflow-x-auto">
        <div className="flex min-w-max gap-8">
          <button className="flex items-center gap-2 border-b-2 border-blue-600 pb-4 text-sm font-bold text-blue-600">
            <Info size={18} /> Informações Gerais
          </button>
          <button className="flex items-center gap-2 border-b-2 border-transparent pb-4 text-sm font-bold text-slate-500 transition-colors hover:text-slate-700">
            <Package size={18} /> Materiais
          </button>
          <button className="flex items-center gap-2 border-b-2 border-transparent pb-4 text-sm font-bold text-slate-500 transition-colors hover:text-slate-700">
            <Settings2 size={18} /> Processos
          </button>
          <button className="flex items-center gap-2 border-b-2 border-transparent pb-4 text-sm font-bold text-slate-500 transition-colors hover:text-slate-700">
            <Wallet size={18} /> Financeiro
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Left Column */}
        <div className="space-y-6 lg:col-span-1">
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="relative aspect-square w-full overflow-hidden rounded-lg border border-slate-100 bg-slate-50">
              <Image
                src={ficha.image || "https://picsum.photos/seed/tshirt/800/800"}
                alt={ficha.name}
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="mb-4 flex items-center gap-2 text-lg font-bold">
              <StraightenIcon className="text-blue-600" size={20} />
              Medidas Principais
            </h3>
            <div className="space-y-3">
              {[
                { label: 'Comprimento', val: '72.0 cm' },
                { label: 'Toráx', val: '54.0 cm' },
                { label: 'Manga', val: '22.5 cm' },
                { label: 'Ombro a Ombro', val: '46.0 cm' },
              ].map((spec) => (
                <div key={spec.label} className="flex justify-between border-b border-slate-50 py-2 text-sm">
                  <span className="text-slate-500">{spec.label}</span>
                  <span className="font-semibold">{spec.val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-8 lg:col-span-2">
          {/* Materials */}
          <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50/50 p-6">
              <h3 className="flex items-center gap-2 text-lg font-bold">
                <FileText className="text-blue-600" size={20} />
                Lista de Materiais (Consumo Médio)
              </h3>
              <button className="flex items-center gap-1 text-xs font-bold text-blue-600 hover:underline">
                <Plus size={14} /> Adicionar
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th className="px-6 py-4">Material</th>
                    <th className="px-6 py-4">Fornecedor</th>
                    <th className="px-6 py-4">Consumo</th>
                    <th className="px-6 py-4">Custo Unit.</th>
                    <th className="px-6 py-4 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {materials.map((mat) => (
                    <tr key={mat.name}>
                      <td className="px-6 py-4">{mat.name}</td>
                      <td className="px-6 py-4 text-slate-500">{mat.supplier}</td>
                      <td className="px-6 py-4">{mat.consumption}</td>
                      <td className="px-6 py-4">{mat.unitCost}</td>
                      <td className="px-6 py-4 text-right font-bold">{mat.total}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="bg-slate-50/50">
                    <td className="px-6 py-4 text-right font-bold text-slate-600" colSpan={4}>Soma Matéria-Prima:</td>
                    <td className="px-6 py-4 text-right font-black text-blue-600">R$ 26,77</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </section>

          {/* Processes */}
          <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 bg-slate-50/50 p-6">
              <h3 className="flex items-center gap-2 text-lg font-bold">
                <Settings2 className="text-blue-600" size={20} />
                Processos de Produção
              </h3>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {processes.map((proc) => (
                  <div key={proc.name} className="flex items-start gap-4 rounded-lg border border-slate-100 bg-slate-50 p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                      <proc.icon size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-bold">{proc.name}</p>
                      <p className="mt-1 text-xs text-slate-500">{proc.time}</p>
                      <p className="mt-1 text-sm font-semibold">Custo: {proc.cost}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Finance */}
          <section className="overflow-hidden rounded-xl bg-slate-900 text-white shadow-xl">
            <div className="border-b border-slate-800 p-6">
              <h3 className="flex items-center gap-2 text-lg font-bold">
                <TrendingUp className="text-blue-600" size={20} />
                Análise Financeira e Margens
              </h3>
            </div>
            <div className="grid grid-cols-1 divide-y divide-slate-800 md:grid-cols-4 md:divide-x md:divide-y-0">
              <div className="p-8">
                <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">Custo de Fab.</p>
                <p className="text-2xl font-black">R$ 40,77</p>
                <p className="mt-1 text-[10px] text-slate-500">M.P. + M.O. + Encargos</p>
              </div>
              <div className="p-8">
                <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">Markup (x)</p>
                <p className="text-2xl font-black text-blue-600">2.40</p>
                <p className="mt-1 text-[10px] text-slate-500">Índice Sugerido</p>
              </div>
              <div className="p-8">
                <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">Margem (%)</p>
                <p className="text-2xl font-black text-emerald-400">38.5%</p>
                <p className="mt-1 text-[10px] text-slate-500">Lucro Líquido Est.</p>
              </div>
              <div className="bg-blue-600/10 p-8">
                <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-blue-600">Preço de Venda</p>
                <p className="text-3xl font-black text-white">R$ 97,85</p>
                <p className="mt-1 text-[10px] text-slate-400">Valor Venda Unitária</p>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Technical Notes */}
      <div className="mb-12 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h4 className="mb-3 flex items-center gap-2 text-sm font-bold">
          <FileText className="text-blue-600" size={18} />
          Notas Técnicas de Produção
        </h4>
        <p className="text-sm leading-relaxed text-slate-600">
          Utilizar agulha 70/10 para evitar furos na malha. Tensão da linha média. Overloque com 4 fios reforçado. 
          Gola deve ser pespontada com 0.5cm de largura. Encolhimento máximo permitido de 3% após primeira lavagem. 
          Silk Screen deve ser curado em estufa a 160°C por 3 minutos.
        </p>
      </div>
      <DeleteConfirmationModal 
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={confirmDelete}
        title="Excluir Ficha Técnica"
        message="Tem certeza que deseja excluir esta ficha técnica permanentemente?"
        itemName={ficha.name}
      />
    </div>
  );
}

function StraightenIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m2 22 20-20" />
      <path d="M8.3 15.7 7 17" />
      <path d="M11.3 12.7 10 14" />
      <path d="M14.3 9.7 13 11" />
      <path d="M17.3 6.7 16 8" />
    </svg>
  );
}
