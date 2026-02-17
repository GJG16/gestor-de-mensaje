import type { Plantilla } from './types';

export const plantillas: Plantilla[] = [
  {
    id: 'invitacion',
    nombre: 'Invitación',
    descripcion: 'Plantilla para invitar a una actividad o proceso',
    datos: {
      sms: 'Hola [Nombre], te invitamos al proceso de [Actividad] el [Fecha] a las [Hora]. ¡Te esperamos!',
      correo: {
        asunto: 'Invitación al proceso de [Nombre del proceso]',
        mensaje: `Estimado/a [Nombre],

Nos complace invitarte al proceso de [Actividad] que se llevará a cabo el [Fecha] a las [Hora].

Para confirmar tu asistencia o si tienes alguna pregunta, no dudes en contactarnos.

Atentamente,
Equipo de Recursos Humanos
[Nombre de la Empresa]`
      },
      whatsapp: 'Hola [Nombre], te invitamos al proceso de [Actividad] el [Fecha] a las [Hora]. ¡Te esperamos!'
    }
  },
  {
    id: 'recordatorio',
    nombre: 'Recordatorio',
    descripcion: 'Plantilla para recordar una actividad programada',
    datos: {
      sms: 'Hola [Nombre], te recordamos el proceso de [Actividad] el [Fecha] a las [Hora]. No olvides asistir.',
      correo: {
        asunto: 'Recordatorio del proceso',
        mensaje: `Queremos recordarte [Nombre],

Este es un recordatorio del proceso de [Actividad] programado para el [Fecha] a las [Hora].

Por favor, confirma tu asistencia respondiendo a este correo.

Saludos cordiales,
Equipo de Recursos Humanos
[Nombre de la Empresa]`
      },
      whatsapp: 'Hola [Nombre], te recordamos el proceso de [Actividad] el [Fecha] a las [Hora]. No olvides asistir.'
    }
  },
  {
    id: 'personalizado',
    nombre: 'Personalizado',
    descripcion: 'Crea tu propio mensaje desde cero',
    datos: {
      sms: '',
      correo: {
        asunto: '',
        mensaje: ''
      },
      whatsapp: ''
    }
  }
];
