import type { Usuario } from '../types';

interface TablaUsuariosProps {
  usuarios: Usuario[];
  alEnviarMensaje: (usuario: Usuario) => void;
}

export const TablaUsuarios = ({ usuarios, alEnviarMensaje }: TablaUsuariosProps) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-amber-50 to-yellow-50 p-4 flex items-center justify-center">
      <div className="w-full max-w-6xl">
        <div className="bg-white rounded-2xl shadow-lg border-2 border-amber-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-amber-50 to-yellow-50 border-b-2 border-amber-200">
                  <th className="px-8 py-5 text-left">
                    <span className="text-xs font-semibold text-amber-800 uppercase tracking-wider">
                      Nombre
                    </span>
                  </th>
                  <th className="px-8 py-5 text-left">
                    <span className="text-xs font-semibold text-amber-800 uppercase tracking-wider">
                      Correo
                    </span>
                  </th>
                  <th className="px-8 py-5 text-left">
                    <span className="text-xs font-semibold text-amber-800 uppercase tracking-wider">
                      Teléfono
                    </span>
                  </th>
                  <th className="px-8 py-5 text-right">
                    <span className="text-xs font-semibold text-amber-800 uppercase tracking-wider">
                      Acción
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {usuarios.map((usuario) => (
                  <tr
                    key={usuario.id}
                    className="hover:bg-amber-50/50 transition-colors duration-150 group"
                  >
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-3">
                        <span className="font-semibold text-slate-900">
                          {usuario.nombre}
                        </span>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <span className="text-slate-600">{usuario.correo}</span>
                    </td>
                    <td className="px-8 py-5">
                      <span className="text-slate-600 font-medium">{usuario.telefono}</span>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <button
                        onClick={() => alEnviarMensaje(usuario)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-amber-700 to-amber-800 text-white text-sm font-semibold rounded-lg hover:from-amber-800 hover:to-amber-900 transition-all duration-150 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-amber-600 focus:ring-offset-2 group-hover:scale-105 active:scale-95"
                      >
                        <span>Enviar</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
