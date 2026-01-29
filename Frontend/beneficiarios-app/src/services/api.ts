import axios from 'axios';
import type { 
  Beneficiario, 
  CreateBeneficiario, 
  UpdateBeneficiario,
  DocumentoIdentidad 
} from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL;

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para manejo de errores
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // El servidor respondió con un código de error
      throw error.response.data;
    } else if (error.request) {
      // La petición fue hecha pero no hubo respuesta
      throw { message: 'No se pudo conectar con el servidor' };
    } else {
      // Algo pasó al configurar la petición
      throw { message: error.message };
    }
  }
);

// ============================================
// Servicios de Beneficiarios
// ============================================

export const beneficiarioService = {
  getAll: async (): Promise<Beneficiario[]> => {
    const response = await apiClient.get<Beneficiario[]>('/beneficiarios');
    return response.data;
  },

  getById: async (id: number): Promise<Beneficiario> => {
    const response = await apiClient.get<Beneficiario>(`/beneficiarios/${id}`);
    return response.data;
  },

  create: async (data: CreateBeneficiario): Promise<Beneficiario> => {
    const response = await apiClient.post<Beneficiario>('/beneficiarios', data);
    return response.data;
  },

  update: async (id: number, data: UpdateBeneficiario): Promise<Beneficiario> => {
    const response = await apiClient.put<Beneficiario>(`/beneficiarios/${id}`, data);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await apiClient.delete(`/beneficiarios/${id}`);
  },
};

// ============================================
// Servicios de Documentos de Identidad
// ============================================

export const documentoIdentidadService = {
  getAll: async (): Promise<DocumentoIdentidad[]> => {
    const response = await apiClient.get<DocumentoIdentidad[]>('/documentosidentidad');
    return response.data;
  },

  getActivos: async (): Promise<DocumentoIdentidad[]> => {
    const response = await apiClient.get<DocumentoIdentidad[]>('/documentosidentidad/activos');
    return response.data;
  },

  getById: async (id: number): Promise<DocumentoIdentidad> => {
    const response = await apiClient.get<DocumentoIdentidad>(`/documentosidentidad/${id}`);
    return response.data;
  },
};
