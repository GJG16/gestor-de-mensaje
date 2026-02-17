import type { TipoCanal } from '../types';
import { MessageSquare, Mail, MessageCircle } from 'lucide-react';

interface PasoCanalesProps {
  canalesSeleccionados: TipoCanal[];
  alAlternarCanal: (canal: TipoCanal) => void;
}

const opcionesCanal = [
  {
    id: 'sms' as TipoCanal,
    nombre: 'SMS',
    descripcion: 'Mensaje de texto',
    icon: MessageSquare,
  },
  {
    id: 'email' as TipoCanal,
    nombre: 'Email',
    descripcion: 'Mensaje con formato',
    icon: Mail,
  },
  {
    id: 'whatsapp' as TipoCanal,
    nombre: 'WhatsApp',
    descripcion: 'Mensajería instantánea',
    icon: MessageCircle,
  },
];

export const PasoCanales = ({
  canalesSeleccionados,
  alAlternarCanal,
}: PasoCanalesProps) => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">
          Selecciona los Canales
        </h2>
        <p className="text-base text-slate-600">
          Elige uno o más canales. El orden será respetado.
        </p>
      </div>

      <div className="grid gap-4">
        {opcionesCanal.map((canal) => {
          const Icono = canal.icon;
          const estaSeleccionado = canalesSeleccionados.includes(canal.id);
          const indiceCanal = canalesSeleccionados.indexOf(canal.id);

          return (
            <button
              key={canal.id}
              onClick={() => alAlternarCanal(canal.id)}
              className={`
                relative w-full p-5 text-left rounded-lg border-2 transition-all
                ${
                  estaSeleccionado
                    ? 'border-amber-600 bg-amber-50'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }
                focus:outline-none focus:ring-2 focus:ring-amber-600 focus:ring-offset-2
              `}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className={`
                    p-2.5 rounded-lg transition-all flex-shrink-0
                    ${estaSeleccionado ? 'bg-amber-700 text-white' : 'bg-slate-100 text-slate-600'}
                  `}>
                    <Icono size={20} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base font-bold text-slate-900">
                      {canal.nombre}
                    </h3>
                    <p className="text-xs text-slate-600 mt-0.5">
                      {canal.descripcion}
                    </p>
                  </div>
                </div>
                {estaSeleccionado && (
                  <div className="flex items-center justify-center min-w-[32px] h-8 bg-amber-700 text-white rounded-lg text-sm font-bold flex-shrink-0">
                    {indiceCanal + 1}
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
