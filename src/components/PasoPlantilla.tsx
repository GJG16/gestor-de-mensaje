import type { TipoPlantilla } from '../types';
import { plantillas } from '../templates';
import { CheckCircle2 } from 'lucide-react';

interface PasoPlantillaProps {
  plantillaSeleccionada: TipoPlantilla;
  alSeleccionarPlantilla: (plantilla: TipoPlantilla) => void;
}

export const PasoPlantilla = ({
  plantillaSeleccionada,
  alSeleccionarPlantilla,
}: PasoPlantillaProps) => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">
          Selecciona una Plantilla
        </h2>
        <p className="text-base text-slate-600">
          Elige el tipo de mensaje que deseas enviar
        </p>
      </div>

      <div className="grid gap-4">
        {plantillas.map((plantilla) => (
          <button
            key={plantilla.id}
            onClick={() => alSeleccionarPlantilla(plantilla.id)}
            className={`
              relative w-full p-5 text-left rounded-lg border-2 transition-all
              ${
                plantillaSeleccionada === plantilla.id
                  ? 'border-amber-600 bg-amber-50'
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }
              focus:outline-none focus:ring-2 focus:ring-amber-600 focus:ring-offset-2
            `}
          >
            <div className="flex items-start gap-4">
              <div className="flex-1">
                <h3 className="text-base font-bold text-slate-900 mb-1">
                  {plantilla.nombre}
                </h3>
                <p className="text-xs text-slate-600">
                  {plantilla.descripcion}
                </p>
              </div>
              {plantillaSeleccionada === plantilla.id && (
                <CheckCircle2 className="text-amber-700 flex-shrink-0 mt-1" size={20} strokeWidth={3} />
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
