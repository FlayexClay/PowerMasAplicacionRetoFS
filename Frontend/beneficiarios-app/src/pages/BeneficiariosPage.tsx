import { useState, useEffect } from 'react';
import { Plus, AlertCircle, Search, Filter, Building2, LayoutGrid, List, Users } from 'lucide-react';
import { BeneficiariosList } from '../components/BeneficiariosList';
import { BeneficiarioForm } from '../components/BeneficiarioForm';
import { Modal } from '../components/modal/Modal';
import { beneficiarioService, documentoIdentidadService } from '../services/api';
import type { Beneficiario, CreateBeneficiario, UpdateBeneficiario, DocumentoIdentidad } from '../types';

export const BeneficiariosPage = () => {
  const [beneficiarios, setBeneficiarios] = useState<Beneficiario[]>([]);
  const [filteredBeneficiarios, setFilteredBeneficiarios] = useState<Beneficiario[]>([]);
  const [documentos, setDocumentos] = useState<DocumentoIdentidad[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBeneficiario, setSelectedBeneficiario] = useState<Beneficiario | undefined>();
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingList, setIsLoadingList] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPais, setSelectedPais] = useState<string>('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    filterBeneficiarios();
  }, [searchTerm, selectedPais, beneficiarios]);

  const loadData = async () => {
    try {
      setIsLoadingList(true);
      setError(null);
      const [beneficiariosData, documentosData] = await Promise.all([
        beneficiarioService.getAll(),
        documentoIdentidadService.getActivos(),
      ]);
      setBeneficiarios(beneficiariosData);
      setFilteredBeneficiarios(beneficiariosData);
      setDocumentos(documentosData);
    } catch (err: any) {
      setError(err.message || 'Error al cargar los datos');
    } finally {
      setIsLoadingList(false);
    }
  };

  const filterBeneficiarios = () => {
    let filtered = [...beneficiarios];
    if (searchTerm) {
      filtered = filtered.filter(b => 
        b.nombreCompleto.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.numeroDocumento.includes(searchTerm)
      );
    }
    if (selectedPais) {
      filtered = filtered.filter(b => 
        documentos.find(d => d.id === b.documentoIdentidadId)?.pais === selectedPais
      );
    }
    setFilteredBeneficiarios(filtered);
  };

  const handleCreate = () => {
    setSelectedBeneficiario(undefined);
    setIsModalOpen(true);
  };

  const handleEdit = (beneficiario: Beneficiario) => {
    setSelectedBeneficiario(beneficiario);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('¿Está seguro de eliminar este beneficiario?')) return;
    try {
      await beneficiarioService.delete(id);
      await loadData();
    } catch (err: any) {
      alert(err.message || 'Error al eliminar el beneficiario');
    }
  };

  const handleSubmit = async (data: CreateBeneficiario | UpdateBeneficiario) => {
    try {
      setIsLoading(true);
      setError(null);
      if ('id' in data) {
        await beneficiarioService.update(data.id, data);
      } else {
        await beneficiarioService.create(data);
      }
      await loadData();
      setIsModalOpen(false);
    } catch (err: any) {
      setError(err.message || 'Error al guardar el beneficiario');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedBeneficiario(undefined);
    setError(null);
  };

  const paises = [...new Set(documentos.map(d => d.pais))].sort();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center">
      {/* Barra de acento superior */}
      <div className="w-full h-1.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600"></div>

      <div className="w-full max-w-7xl flex flex-col min-h-screen animate-fadeIn">
        
        {/* Header Corporativo con Glassmorphism */}
        <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-gray-200 px-6 py-4 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3 pr-5 border-r border-gray-200">
                <div className="bg-blue-600 p-2 rounded-xl shadow-lg shadow-blue-200">
                  <Building2 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-black text-gray-900 tracking-tight">PowerMas</h1>
                  <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">Business Suite</p>
                </div>
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-800">Gestión de Beneficiarios</h2>
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </span>
                  <p className="text-xs font-medium text-gray-500">{filteredBeneficiarios.length} registros encontrados</p>
                </div>
              </div>
            </div>

            <button
              onClick={handleCreate}
              className="group flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-200 transition-all font-bold text-sm"
            >
              <Plus size={18} className="group-hover:rotate-90 transition-transform" />
              Nuevo Registro
            </button>
          </div>
        </header>

        {/* Panel de Herramientas y Filtros */}
        <div className="px-6 py-6">
          <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-elegant animate-slideDown">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              
              <div className="flex-1 flex flex-col sm:flex-row gap-3">
                {/* Buscador Mejorado */}
                <div className="flex-1 relative group">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={18} />
                  <input
                    type="text"
                    placeholder="Buscar por nombre o número de documento..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all text-sm font-medium outline-none"
                  />
                </div>

                {/* Filtro País */}
                <div className="w-full sm:w-64 relative group">
                  <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 pointer-events-none" size={18} />
                  <select
                    value={selectedPais}
                    onChange={(e) => setSelectedPais(e.target.value)}
                    className="w-full pl-11 pr-10 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all appearance-none cursor-pointer text-sm font-semibold text-gray-700 outline-none"
                  >
                    <option value="">Todos los países</option>
                    {paises.map(pais => (
                      <option key={pais} value={pais}>{pais}</option>
                    ))}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </div>
              </div>

              {/* Selector de modo de vista */}
              <div className="flex items-center gap-1 bg-gray-100 p-1.5 rounded-xl self-end lg:self-center">
                <button
                  onClick={() => setViewMode('list')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all text-xs font-bold ${
                    viewMode === 'list' 
                      ? 'bg-white shadow-sm text-blue-600' 
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <List size={16} /> LISTA
                </button>
                <button
                  onClick={() => setViewMode('grid')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all text-xs font-bold ${
                    viewMode === 'grid' 
                      ? 'bg-white shadow-sm text-blue-600' 
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <LayoutGrid size={16} /> GRID
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Contenido Principal */}
        <main className="flex-1 px-6 pb-12">
          {error && (
            <div className="mb-6 bg-red-50 border-l-4 border-red-500 rounded-r-xl p-4 flex items-start gap-3 animate-slideDown shadow-sm">
              <AlertCircle className="text-red-500 flex-shrink-0 mt-0.5" size={20} />
              <div>
                <h3 className="text-sm font-bold text-red-800 uppercase tracking-tight">Atención</h3>
                <p className="text-sm text-red-700 mt-0.5 font-medium">{error}</p>
              </div>
            </div>
          )}

          {/* Renderizado de la lista/grid con sombra elegante */}
          <div className="rounded-2xl overflow-hidden">
            <BeneficiariosList
              beneficiarios={filteredBeneficiarios}
              onEdit={handleEdit}
              onDelete={handleDelete}
              isLoading={isLoadingList}
            />
          </div>
        </main>

        {/* Footer Minimalista */}
        <footer className="bg-white border-t border-gray-200 mt-auto">
          <div className="max-w-7xl mx-auto px-6 py-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-bold text-gray-400 uppercase tracking-widest">
              <div className="flex items-center gap-2">
                <Building2 size={14} className="text-gray-300" />
                <p>© 2026 PowerMas Business Solutions</p>
              </div>
              <div className="flex gap-6">
                <span className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                  System Status: Optimal
                </span>
                <span>V 1.0.0</span>
              </div>
            </div>
          </div>
        </footer>

        {/* Modales */}
        <Modal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          title={selectedBeneficiario ? 'Actualizar Información' : 'Registrar Nuevo Beneficiario'}
        >
          <div className="p-1">
            <BeneficiarioForm
              beneficiario={selectedBeneficiario}
              documentos={documentos}
              onSubmit={handleSubmit}
              onCancel={handleCloseModal}
              isLoading={isLoading}
            />
          </div>
        </Modal>
      </div>
    </div>
  );
};