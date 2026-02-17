import type { TipoCanal, DatosEmail } from '../types';
import { MessageSquare, Mail, MessageCircle } from 'lucide-react';

interface PasoConfiguracionProps {
  canal: TipoCanal;
  valorSms: string;
  valorCorreo: DatosEmail;
  valorWhatsapp: string;
  alCambiarSms: (valor: string) => void;
  alCambiarCorreo: (valor: DatosEmail) => void;
  alCambiarWhatsapp: (valor: string) => void;
}

const configuracionCanal = {
  sms: {
    nombre: 'SMS',
    icon: MessageSquare,
    marcador: 'Escribe tu mensaje SMS...',
    maximo: 160,
  },
  email: {
    nombre: 'Email',
    icon: Mail,
    marcadorAsunto: 'Asunto',
    marcadorMensaje: 'Contenido del mensaje...',
  },
  whatsapp: {
    nombre: 'WhatsApp',
    icon: MessageCircle,
    marcador: 'Escribe tu mensaje de WhatsApp...',
    maximo: 4096,
  },
};

export const PasoConfiguracion = ({
  canal,
  valorSms,
  valorCorreo,
  valorWhatsapp,
  alCambiarSms,
  alCambiarCorreo,
  alCambiarWhatsapp,
}: PasoConfiguracionProps) => {
  const config = configuracionCanal[canal];
  const Icono = config.icon;

  const renderizarInputCanal = () => {
    switch (canal) {
      case 'sms':
        return (
          <div className="space-y-4">
            <textarea
              value={valorSms}
              onChange={(e) => alCambiarSms(e.target.value)}
              placeholder={configuracionCanal.sms.marcador}
              rows={7}
              maxLength={configuracionCanal.sms.maximo}
              className="w-full px-5 py-4 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-transparent resize-none text-base text-slate-900 placeholder:text-slate-400 font-medium"
            />
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-500">Máximo {configuracionCanal.sms.maximo} caracteres</span>
              <span className={`font-semibold ${
                valorSms.length > configuracionCanal.sms.maximo * 0.9
                  ? 'text-orange-600'
                  : 'text-slate-600'
              }`}>
                {valorSms.length}/{configuracionCanal.sms.maximo}
              </span>
            </div>
          </div>
        );

      case 'email':
        return (
          <div className="space-y-5">
            <div>
              <label className="block text-base font-semibold text-slate-700 mb-3">
                Asunto
              </label>
              <input
                type="text"
                value={valorCorreo.asunto}
                onChange={(e) =>
                  alCambiarCorreo({ ...valorCorreo, asunto: e.target.value })
                }
                placeholder={configuracionCanal.email.marcadorAsunto}
                className="w-full px-5 py-4 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-transparent text-base text-slate-900 placeholder:text-slate-400 font-medium"
              />
            </div>
            <div>
              <label className="block text-base font-semibold text-slate-700 mb-3">
                Mensaje
              </label>
              <textarea
                value={valorCorreo.mensaje}
                onChange={(e) =>
                  alCambiarCorreo({ ...valorCorreo, mensaje: e.target.value })
                }
                placeholder={configuracionCanal.email.marcadorMensaje}
                rows={8}
                className="w-full px-5 py-4 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-transparent resize-none text-base text-slate-900 placeholder:text-slate-400 font-medium"
              />
            </div>
          </div>
        );

      case 'whatsapp':
        return (
          <div className="space-y-4">
            <textarea
              value={valorWhatsapp}
              onChange={(e) => alCambiarWhatsapp(e.target.value)}
              placeholder={configuracionCanal.whatsapp.marcador}
              rows={8}
              maxLength={configuracionCanal.whatsapp.maximo}
              className="w-full px-5 py-4 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-transparent resize-none text-base text-slate-900 placeholder:text-slate-400 font-medium"
            />
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-500">Máximo {configuracionCanal.whatsapp.maximo} caracteres</span>
              <span className={`font-semibold ${
                valorWhatsapp.length > configuracionCanal.whatsapp.maximo * 0.9
                  ? 'text-orange-600'
                  : 'text-slate-600'
              }`}>
                {valorWhatsapp.length}/{configuracionCanal.whatsapp.maximo}
              </span>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 pb-5 border-b border-slate-200">
        <div className="p-3 bg-amber-100 text-amber-700 rounded-lg flex items-center justify-center">
          <Icono size={24} />
        </div>
        <div className="flex-1">
          <h2 className="text-xl font-bold text-slate-900">
            Configura tu {config.nombre}
          </h2>
        </div>
      </div>

      {renderizarInputCanal()}
    </div>
  );
};
