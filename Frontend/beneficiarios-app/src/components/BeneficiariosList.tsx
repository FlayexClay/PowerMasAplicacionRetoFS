import { Edit2, Trash2, User, UserPlus } from 'lucide-react';
import type { Beneficiario } from '../types';
import { formatearFecha } from '../utils/validations';

interface Props {
  beneficiarios: Beneficiario[];
  onEdit: (beneficiario: Beneficiario) => void;
  onDelete: (id: number) => void;
  isLoading?: boolean;
}

export const BeneficiariosList = ({ beneficiarios, onEdit, onDelete, isLoading }: Props) => {
  // Estado de carga con el spinner y animación de pulso
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-32 animate-fadeIn">
        <div className="relative">
          <div className="w-20 h-20 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
          <div className="absolute inset-0 w-20 h-20 border-4 border-transparent border-b-indigo-400 rounded-full animate-spin [animation-duration:1.5s]"></div>
        </div>
        <p className="mt-6 text-gray-500 font-medium animate-pulse">Sincronizando beneficiarios...</p>
      </div>
    );
  }

  // Estado vacío mejorado visualmente
  if (beneficiarios.length === 0) {
    return (
      <div className="text-center py-24 px-4 animate-scaleIn">
        <div className="inline-flex items-center justify-center w-24 h-24 bg-gray-50 rounded-full mb-6 shadow-inner">
          <UserPlus className="w-12 h-12 text-gray-300" />
        </div>
        <h3 className="text-2xl font-bold text-gray-800 mb-2">Lista vacía</h3>
        <p className="text-gray-500 max-w-sm mx-auto">
          No hay registros que coincidan. Intenta ajustar los filtros o agrega un nuevo beneficiario.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full animate-fadeIn">
      {/* --- VISTA DE TARJETAS (Móvil/Tablet) --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 lg:hidden">
        {beneficiarios.map((beneficiario) => (
          <div
            key={beneficiario.id}
            className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-elegant hover-lift"
          >
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-5">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 glass rounded-xl flex items-center justify-center shadow-lg">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-bold text-lg leading-tight truncate">
                    {beneficiario.nombreCompleto}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-blue-100 text-xs font-medium px-2 py-0.5 bg-white/10 rounded-full">
                      ID: {beneficiario.id}
                    </span>
                    <span className="text-blue-100 text-xs font-medium">{beneficiario.edad} años</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Documento</p>
                  <p className="text-sm font-semibold text-gray-800">{beneficiario.abreviaturaDocumento}: {beneficiario.numeroDocumento}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Sexo</p>
                  <span className={`inline-block mt-1 px-3 py-0.5 rounded-full text-xs font-bold ${
                    beneficiario.sexo === 'M' ? 'bg-blue-50 text-blue-700' : 'bg-pink-50 text-pink-700'
                  }`}>
                    {beneficiario.sexo === 'M' ? 'MASCULINO' : 'FEMENINO'}
                  </span>
                </div>
              </div>
              
              <div className="pt-2 border-t border-gray-50">
                <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Fecha de Nacimiento</p>
                <p className="text-sm text-gray-600 font-medium">{formatearFecha(beneficiario.fechaNacimiento)}</p>
              </div>
            </div>

            <div className="px-5 py-4 bg-gray-50/50 flex gap-3">
              <button
                onClick={() => onEdit(beneficiario)}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-white border border-gray-200 text-blue-600 rounded-xl font-semibold text-sm shadow-sm hover:bg-blue-50 hover:border-blue-200 transition-all"
              >
                <Edit2 size={16} /> Editar
              </button>
              <button
                onClick={() => onDelete(beneficiario.id)}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-white border border-gray-200 text-red-500 rounded-xl font-semibold text-sm shadow-sm hover:bg-red-50 hover:border-red-200 transition-all"
              >
                <Trash2 size={16} /> Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* --- VISTA DE TABLA (Desktop) --- */}
      <div className="hidden lg:block overflow-hidden bg-white rounded-2xl border border-gray-200 shadow-elegant-lg mx-4 mb-8 animate-slideUp">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-50/80 backdrop-blur-sm border-b border-gray-200">
              <th className="px-6 py-5 text-left text-[11px] font-bold text-gray-500 uppercase tracking-widest">Beneficiario</th>
              <th className="px-6 py-5 text-left text-[11px] font-bold text-gray-500 uppercase tracking-widest">Documentación</th>
              <th className="px-6 py-5 text-left text-[11px] font-bold text-gray-500 uppercase tracking-widest">Nacimiento</th>
              <th className="px-6 py-5 text-left text-[11px] font-bold text-gray-500 uppercase tracking-widest">Perfil</th>
              <th className="px-6 py-5 text-right text-[11px] font-bold text-gray-500 uppercase tracking-widest">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {beneficiarios.map((beneficiario) => (
              <tr key={beneficiario.id} className="group hover:bg-blue-50/40 transition-all">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                      <User className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900 leading-tight">{beneficiario.nombreCompleto}</p>
                      <p className="text-[11px] text-gray-400 mt-0.5 font-medium">ID de Registro: #{beneficiario.id}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="inline-flex flex-col">
                    <span className="text-sm font-semibold text-gray-800">{beneficiario.abreviaturaDocumento}: {beneficiario.numeroDocumento}</span>
                    <span className="text-[11px] text-gray-500 font-medium italic">{beneficiario.nombreDocumento}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-600 font-medium">
                    {formatearFecha(beneficiario.fechaNacimiento)}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col gap-1.5">
                    <span className="w-fit px-2.5 py-0.5 rounded-lg text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-100">
                      {beneficiario.edad} AÑOS
                    </span>
                    <span className={`w-fit px-2.5 py-0.5 rounded-lg text-[10px] font-bold border ${
                      beneficiario.sexo === 'M' 
                        ? 'bg-blue-50 text-blue-700 border-blue-100' 
                        : 'bg-pink-50 text-pink-700 border-pink-100'
                    }`}>
                      {beneficiario.sexo === 'M' ? 'MASCULINO' : 'FEMENINO'}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => onEdit(beneficiario)}
                      className="p-2.5 text-blue-600 hover:bg-blue-100 rounded-xl transition-all hover:shadow-sm"
                      title="Editar registro"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => onDelete(beneficiario.id)}
                      className="p-2.5 text-red-500 hover:bg-red-50 rounded-xl transition-all hover:shadow-sm"
                      title="Eliminar registro"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};