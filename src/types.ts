export interface Usuario {
  id: number;
  nombre: string;
  correo: string;
  telefono: string;
}

export type TipoPlantilla = 'invitacion' | 'recordatorio' | 'personalizado' | '';

export type TipoCanal = 'sms' | 'email' | 'whatsapp';

export interface DatosEmail {
  asunto: string;
  mensaje: string;
}

export interface DatosFormulario {
  plantilla: TipoPlantilla;
  canales: TipoCanal[];
  datos: {
    sms: string;
    correo: DatosEmail;
    whatsapp: string;
  };
}

export interface Plantilla {
  id: TipoPlantilla;
  nombre: string;
  descripcion: string;
  datos: {
    sms: string;
    correo: DatosEmail;
    whatsapp: string;
  };
}
