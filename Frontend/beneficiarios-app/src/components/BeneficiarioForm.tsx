import { useState, useEffect } from "react";
import {
  User,
  FileText,
  Calendar,
  Users as UsersIcon,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import type {
  Beneficiario,
  CreateBeneficiario,
  UpdateBeneficiario,
  DocumentoIdentidad,
} from "../types";
import { validarNumeroDocumento } from "../utils/validations";

interface Props {
  beneficiario?: Beneficiario;
  documentos: DocumentoIdentidad[];
  onSubmit: (data: CreateBeneficiario | UpdateBeneficiario) => Promise<void>;
  onCancel: () => void;
  isLoading?: boolean;
}

// ✅ SOLUCIÓN: InputWrapper movido FUERA del componente principal
// Se agregan 'touched' y 'errors' a las props para que pueda acceder a ellos
const InputWrapper = ({ children, label, error, icon, required, touched, errors }: any) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-sm font-bold text-gray-700 flex items-center gap-2 ml-1">
      {icon} {label} {required && <span className="text-red-500">*</span>}
    </label>
    {children}
    {error && touched[error] && errors[error] && (
      <div className="flex items-center gap-1.5 text-xs font-bold text-red-500 mt-1 ml-1 animate-fadeIn">
        <AlertCircle size={12} /> {errors[error]}
      </div>
    )}
  </div>
);

export const BeneficiarioForm = ({
  beneficiario,
  documentos,
  onSubmit,
  onCancel,
  isLoading,
}: Props) => {
  const [formData, setFormData] = useState({
    nombres: beneficiario?.nombres || "",
    apellidos: beneficiario?.apellidos || "",
    documentoIdentidadId: beneficiario?.documentoIdentidadId || 0,
    numeroDocumento: beneficiario?.numeroDocumento || "",
    fechaNacimiento: beneficiario?.fechaNacimiento?.split("T")[0] || "",
    sexo: (beneficiario?.sexo || "M") as "M" | "F",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [documentoSeleccionado, setDocumentoSeleccionado] = useState<DocumentoIdentidad | undefined>();

  useEffect(() => {
    if (formData.documentoIdentidadId) {
      const doc = documentos.find(d => d.id === Number(formData.documentoIdentidadId));
      setDocumentoSeleccionado(doc);
    }
  }, [formData.documentoIdentidadId, documentos]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;

    if (name === "numeroDocumento" && documentoSeleccionado?.soloNumeros) {
      const onlyNums = value.replace(/\D/g, "");
      setFormData(prev => ({ ...prev, [name]: onlyNums }));
      return;
    }

    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleBlur = (field: string) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    validateField(field, formData[field as keyof typeof formData]);
  };

  const validateField = (field: string, value: any) => {
    setErrors(prevErrors => {
      const newErrors = { ...prevErrors };
      
      switch (field) {
        case "nombres":
          if (!value.trim()) newErrors.nombres = "Obligatorio";
          else delete newErrors.nombres;
          break;
        case "apellidos":
          if (!value.trim()) newErrors.apellidos = "Obligatorio";
          else delete newErrors.apellidos;
          break;
        case "numeroDocumento":
          const errorDoc = validarNumeroDocumento(value, documentoSeleccionado);
          if (errorDoc) newErrors.numeroDocumento = errorDoc;
          else delete newErrors.numeroDocumento;
          break;
        case "fechaNacimiento":
          if (!value) newErrors.fechaNacimiento = "Obligatorio";
          else if (new Date(value) >= new Date()) newErrors.fechaNacimiento = "Fecha inválida";
          else delete newErrors.fechaNacimiento;
          break;
        default:
          break;
      }
      return newErrors;
    });
  };

  const validateAll = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.nombres.trim()) newErrors.nombres = "Obligatorio";
    if (!formData.apellidos.trim()) newErrors.apellidos = "Obligatorio";
    if (!formData.documentoIdentidadId) newErrors.documentoIdentidadId = "Seleccione tipo";
    
    const errorDoc = validarNumeroDocumento(formData.numeroDocumento, documentoSeleccionado);
    if (errorDoc) newErrors.numeroDocumento = errorDoc;
    
    if (!formData.fechaNacimiento) newErrors.fechaNacimiento = "Obligatorio";

    setErrors(newErrors);
    setTouched({
      nombres: true, apellidos: true, documentoIdentidadId: true,
      numeroDocumento: true, fechaNacimiento: true, sexo: true
    });
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateAll()) return;

    try {
      const data = { ...formData, documentoIdentidadId: Number(formData.documentoIdentidadId) };
      if (beneficiario) await onSubmit({ ...data, id: beneficiario.id });
      else await onSubmit(data);
    } catch (error: any) {
      if (error.errors) {
        const apiErrors: Record<string, string> = {};
        error.errors.forEach((err: any) => { apiErrors[err.field] = err.message; });
        setErrors(apiErrors);
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        
        {/* ✅ Pasamos 'touched' y 'errors' explícitamente */}
        <InputWrapper 
          label="Nombres" 
          error="nombres" 
          icon={<User size={14} className="text-blue-500" />} 
          required
          touched={touched}
          errors={errors}
        >
          <input
            type="text"
            name="nombres"
            value={formData.nombres}
            onChange={handleChange}
            onBlur={() => handleBlur("nombres")}
            className={`w-full px-4 py-2.5 rounded-xl border-2 transition-all outline-none ${
              errors.nombres && touched.nombres ? "border-red-200 bg-red-50 focus:border-red-400" : "border-gray-100 bg-gray-50 focus:border-blue-400 focus:bg-white"
            }`}
            placeholder="Nombres"
          />
        </InputWrapper>

        <InputWrapper 
          label="Apellidos" 
          error="apellidos" 
          icon={<User size={14} className="text-blue-500" />} 
          required
          touched={touched}
          errors={errors}
        >
          <input
            type="text"
            name="apellidos"
            value={formData.apellidos}
            onChange={handleChange}
            onBlur={() => handleBlur("apellidos")}
            className={`w-full px-4 py-2.5 rounded-xl border-2 transition-all outline-none ${
              errors.apellidos && touched.apellidos ? "border-red-200 bg-red-50 focus:border-red-400" : "border-gray-100 bg-gray-50 focus:border-blue-400 focus:bg-white"
            }`}
            placeholder="Apellidos"
          />
        </InputWrapper>

        <InputWrapper 
          label="Tipo Documento" 
          error="documentoIdentidadId" 
          icon={<FileText size={14} className="text-purple-500" />} 
          required
          touched={touched}
          errors={errors}
        >
          <select
            name="documentoIdentidadId"
            value={formData.documentoIdentidadId}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-100 bg-gray-50 outline-none focus:border-blue-400 focus:bg-white transition-all"
          >
            <option value={0}>Seleccione...</option>
            {documentos.map(doc => (
              <option key={doc.id} value={doc.id}>{doc.pais} - {doc.abreviatura}</option>
            ))}
          </select>
        </InputWrapper>

        <InputWrapper 
          label="N° Documento" 
          error="numeroDocumento" 
          icon={<FileText size={14} className="text-blue-500" />} 
          required
          touched={touched}
          errors={errors}
        >
          <div className="relative">
            <input
              type="text"
              name="numeroDocumento"
              value={formData.numeroDocumento}
              onChange={handleChange}
              onBlur={() => handleBlur("numeroDocumento")}
              maxLength={documentoSeleccionado?.longitud || 20}
              className={`w-full px-4 py-2.5 rounded-xl border-2 transition-all outline-none ${
                errors.numeroDocumento && touched.numeroDocumento ? "border-red-200 bg-red-50 focus:border-red-400" : "border-gray-100 bg-gray-50 focus:border-blue-400 focus:bg-white"
              }`}
              placeholder="Número..."
              disabled={!documentoSeleccionado}
            />
            {documentoSeleccionado && !errors.numeroDocumento && formData.numeroDocumento && (
              <CheckCircle size={16} className="absolute right-3 top-3 text-green-500" />
            )}
          </div>
        </InputWrapper>

        <InputWrapper 
          label="F. Nacimiento" 
          error="fechaNacimiento" 
          icon={<Calendar size={14} className="text-green-500" />} 
          required
          touched={touched}
          errors={errors}
        >
          <input
            type="date"
            name="fechaNacimiento"
            value={formData.fechaNacimiento}
            onChange={handleChange}
            onBlur={() => handleBlur("fechaNacimiento")}
            className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-100 bg-gray-50 outline-none focus:border-blue-400 focus:bg-white transition-all"
          />
        </InputWrapper>

        <InputWrapper 
          label="Sexo" 
          icon={<UsersIcon size={14} className="text-pink-500" />} 
          required
          touched={touched}
          errors={errors}
        >
          <select
            name="sexo"
            value={formData.sexo}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-100 bg-gray-50 outline-none focus:border-blue-400 focus:bg-white transition-all"
          >
            <option value="M">Masculino</option>
            <option value="F">Femenino</option>
          </select>
        </InputWrapper>
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <button type="button" onClick={onCancel} className="px-6 py-2.5 font-bold text-gray-500 hover:text-gray-700 transition-colors">
          Cancelar
        </button>
        <button
          type="submit"
          disabled={isLoading}
          className="px-8 py-2.5 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95 disabled:opacity-50"
        >
          {isLoading ? "Cargando..." : beneficiario ? "Actualizar" : "Guardar Beneficiario"}
        </button>
      </div>
    </form>
  );
};