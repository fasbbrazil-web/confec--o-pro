import { getSupabase } from './supabase';

export interface OrdemProducao {
  id: string;
  product: string;
  collection: string;
  grade: string;
  qty: number;
  status: 'Corte' | 'Costura' | 'CQ' | 'Acabamento';
  statusColor: 'amber' | 'blue' | 'purple' | 'emerald';
  createdAt: string;
}

export interface Material {
  id: string;
  name: string;
  category: string;
  qty: number;
  unit: string;
  status: string;
  statusColor: string;
  color: string;
}

export interface Client {
  id: string;
  name: string;
  cnpj: string;
  email: string;
  phone: string;
  city: string;
  status: string;
}

export interface Employee {
  id: string;
  name: string;
  role: string;
  department: string;
  shift: string;
  salary: string;
  status: string;
}

export interface Diaria {
  id: string;
  name: string;
  service: string;
  date: string;
  value: string;
  status: string;
}

export interface FichaTecnica {
  id: string;
  name: string;
  ref: string;
  status: string;
  image: string;
  category: string;
}

export const db = {
  orders: {
    getAll: async () => {
      const { data, error } = await getSupabase()
        .from('ordens')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data.map(item => ({
        ...item,
        statusColor: item.status_color,
        createdAt: item.created_at
      })) as OrdemProducao[];
    },
    getById: async (id: string) => {
      const { data, error } = await getSupabase()
        .from('ordens')
        .select('*')
        .eq('id', id)
        .single();
      
      if (error) throw error;
      return {
        ...data,
        statusColor: data.status_color,
        createdAt: data.created_at
      } as OrdemProducao;
    },
    create: async (data: Omit<OrdemProducao, 'id' | 'createdAt'>) => {
      const { data: newOrder, error } = await getSupabase()
        .from('ordens')
        .insert([{
          product: data.product,
          collection: data.collection,
          grade: data.grade,
          qty: data.qty,
          status: data.status,
          status_color: data.statusColor
        }])
        .select()
        .single();
      
      if (error) throw error;
      return {
        ...newOrder,
        statusColor: newOrder.status_color,
        createdAt: newOrder.created_at
      } as OrdemProducao;
    },
    update: async (id: string, data: Partial<OrdemProducao>) => {
      const updateData: any = { ...data };
      if (data.statusColor) {
        updateData.status_color = data.statusColor;
        delete updateData.statusColor;
      }

      const { data: updated, error } = await getSupabase()
        .from('ordens')
        .update(updateData)
        .eq('id', id)
        .select()
        .single();
      
      if (error) throw error;
      return {
        ...updated,
        statusColor: updated.status_color,
        createdAt: updated.created_at
      } as OrdemProducao;
    },
    delete: async (id: string) => {
      const { error } = await getSupabase()
        .from('ordens')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
      return true;
    }
  },
  materials: {
    getAll: async () => {
      const { data, error } = await getSupabase()
        .from('estoque')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data.map(item => ({
        ...item,
        statusColor: item.status_color
      })) as Material[];
    },
    getById: async (id: string) => {
      const { data, error } = await getSupabase()
        .from('estoque')
        .select('*')
        .eq('id', id)
        .single();
      
      if (error) throw error;
      return {
        ...data,
        statusColor: data.status_color
      } as Material;
    },
    create: async (data: Omit<Material, 'id'>) => {
      const { data: newMaterial, error } = await getSupabase()
        .from('estoque')
        .insert([{
          name: data.name,
          category: data.category,
          qty: data.qty,
          unit: data.unit,
          status: data.status,
          status_color: data.statusColor,
          color: data.color
        }])
        .select()
        .single();
      
      if (error) throw error;
      return {
        ...newMaterial,
        statusColor: newMaterial.status_color
      } as Material;
    },
    update: async (id: string, data: Partial<Material>) => {
      const updateData: any = { ...data };
      if (data.statusColor) {
        updateData.status_color = data.statusColor;
        delete updateData.statusColor;
      }

      const { data: updated, error } = await getSupabase()
        .from('estoque')
        .update(updateData)
        .eq('id', id)
        .select()
        .single();
      
      if (error) throw error;
      return {
        ...updated,
        statusColor: updated.status_color
      } as Material;
    },
    delete: async (id: string) => {
      const { error } = await getSupabase()
        .from('estoque')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
      return true;
    }
  },
  clients: {
    getAll: async () => {
      const { data, error } = await getSupabase()
        .from('clientes')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data as Client[];
    },
    getById: async (id: string) => {
      const { data, error } = await getSupabase()
        .from('clientes')
        .select('*')
        .eq('id', id)
        .single();
      
      if (error) throw error;
      return data as Client;
    },
    create: async (data: Omit<Client, 'id'>) => {
      const { data: newClient, error } = await getSupabase()
        .from('clientes')
        .insert([data])
        .select()
        .single();
      
      if (error) throw error;
      return newClient as Client;
    },
    update: async (id: string, data: Partial<Client>) => {
      const { data: updated, error } = await getSupabase()
        .from('clientes')
        .update(data)
        .eq('id', id)
        .select()
        .single();
      
      if (error) throw error;
      return updated as Client;
    },
    delete: async (id: string) => {
      const { error } = await getSupabase()
        .from('clientes')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
      return true;
    }
  },
  employees: {
    getAll: async () => {
      const { data, error } = await getSupabase()
        .from('funcionarios')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data as Employee[];
    },
    getById: async (id: string) => {
      const { data, error } = await getSupabase()
        .from('funcionarios')
        .select('*')
        .eq('id', id)
        .single();
      
      if (error) throw error;
      return data as Employee;
    },
    create: async (data: Omit<Employee, 'id'>) => {
      const { data: newEmployee, error } = await getSupabase()
        .from('funcionarios')
        .insert([data])
        .select()
        .single();
      
      if (error) throw error;
      return newEmployee as Employee;
    },
    update: async (id: string, data: Partial<Employee>) => {
      const { data: updated, error } = await getSupabase()
        .from('funcionarios')
        .update(data)
        .eq('id', id)
        .select()
        .single();
      
      if (error) throw error;
      return updated as Employee;
    },
    delete: async (id: string) => {
      const { error } = await getSupabase()
        .from('funcionarios')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
      return true;
    }
  },
  diarias: {
    getAll: async () => {
      const { data, error } = await getSupabase()
        .from('diarias')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data as Diaria[];
    },
    getById: async (id: string) => {
      const { data, error } = await getSupabase()
        .from('diarias')
        .select('*')
        .eq('id', id)
        .single();
      
      if (error) throw error;
      return data as Diaria;
    },
    create: async (data: Omit<Diaria, 'id'>) => {
      const { data: newDiaria, error } = await getSupabase()
        .from('diarias')
        .insert([data])
        .select()
        .single();
      
      if (error) throw error;
      return newDiaria as Diaria;
    },
    update: async (id: string, data: Partial<Diaria>) => {
      const { data: updated, error } = await getSupabase()
        .from('diarias')
        .update(data)
        .eq('id', id)
        .select()
        .single();
      
      if (error) throw error;
      return updated as Diaria;
    },
    delete: async (id: string) => {
      const { error } = await getSupabase()
        .from('diarias')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
      return true;
    }
  },
  fichas: {
    getAll: async () => {
      const { data, error } = await getSupabase()
        .from('fichas')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data as FichaTecnica[];
    },
    getById: async (id: string) => {
      const { data, error } = await getSupabase()
        .from('fichas')
        .select('*')
        .eq('id', id)
        .single();
      
      if (error) throw error;
      return data as FichaTecnica;
    },
    create: async (data: Omit<FichaTecnica, 'id'>) => {
      const { data: newFicha, error } = await getSupabase()
        .from('fichas')
        .insert([data])
        .select()
        .single();
      
      if (error) throw error;
      return newFicha as FichaTecnica;
    },
    update: async (id: string, data: Partial<FichaTecnica>) => {
      const { data: updated, error } = await getSupabase()
        .from('fichas')
        .update(data)
        .eq('id', id)
        .select()
        .single();
      
      if (error) throw error;
      return updated as FichaTecnica;
    },
    delete: async (id: string) => {
      const { error } = await getSupabase()
        .from('fichas')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
      return true;
    }
  }
};


