import type { DocumentoIdentidad } from '../types';

export const validarNumeroDocumento = (
  numeroDocumento: string,
  documento: DocumentoIdentidad | undefined
): string | null => {
  if (!documento) {
    return 'Debe seleccionar un tipo de documento';
  }

  if (!numeroDocumento || numeroDocumento.trim() === '') {
    return 'El número de documento es obligatorio';
  }

  if (numeroDocumento.length !== documento.longitud) {
    return `El ${documento.nombre} debe tener ${documento.longitud} caracteres`;
  }

  if (documento.soloNumeros && !/^\d+$/.test(numeroDocumento)) {
    return `El ${documento.nombre} solo debe contener números`;
  }

  return null;
};

export const formatearFecha = (fecha: string): string => {
  return new Date(fecha).toLocaleDateString('es-PE', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export const calcularEdad = (fechaNacimiento: string): number => {
  const hoy = new Date();
  const nacimiento = new Date(fechaNacimiento);
  let edad = hoy.getFullYear() - nacimiento.getFullYear();
  const mes = hoy.getMonth() - nacimiento.getMonth();
  
  if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
    edad--;
  }
  
  return edad;
};
