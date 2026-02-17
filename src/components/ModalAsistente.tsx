import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowLeft, ArrowRight, Send, CheckCircle } from 'lucide-react';
import type { Usuario, TipoCanal, DatosFormulario, TipoPlantilla } from '../types';
import { plantillas } from '../templates';
import { PasoPlantilla } from './PasoPlantilla';
import { PasoCanales } from './PasoCanales';
import { PasoConfiguracion } from './PasoConfiguracion';

interface ModalAsistenteProps {
  abierto: boolean;
  alCerrar: () => void;
  usuario: Usuario | null;
}

type PasoAsistente = 'plantilla' | 'canales' | TipoCanal | 'exito';

export const ModalAsistente = ({ abierto, alCerrar, usuario }: ModalAsistenteProps) => {
  const [datosFormulario, setDatosFormulario] = useState<DatosFormulario>({
    plantilla: '',
    canales: [],
    datos: {
      sms: '',
      correo: { asunto: '', mensaje: '' },
      whatsapp: '',
    },
  });

  const [pasoActual, setPasoActual] = useState<PasoAsistente>('plantilla');
  const [canalesVisitados, setCanalesVisitados] = useState<Set<TipoCanal>>(
    new Set()
  );

  useEffect(() => {
    if (abierto) {
      setPasoActual('plantilla');
      setCanalesVisitados(new Set());
    }
  }, [abierto]);

  const generarPasos = (): PasoAsistente[] => {
    const pasos: PasoAsistente[] = ['plantilla', 'canales'];
    datosFormulario.canales.forEach((canal) => {
      pasos.push(canal);
    });
    return pasos;
  };

  const pasos = generarPasos();
  const indicePasoActual = pasos.indexOf(pasoActual);
  const esUltimoPaso = indicePasoActual === pasos.length - 1;
  const esPrimerPaso = indicePasoActual === 0;

  const manejarSeleccionPlantilla = (plantilla: TipoPlantilla) => {
    const plantillaSeleccionada = plantillas.find((p) => p.id === plantilla);
    if (plantillaSeleccionada) {
      setDatosFormulario({
        ...datosFormulario,
        plantilla,
        datos: {
          ...plantillaSeleccionada.datos,
        },
      });
    }
  };

  const manejarAlternarCanal = (canal: TipoCanal) => {
    const estaSeleccionado = datosFormulario.canales.includes(canal);
    let nuevosCanales: TipoCanal[];

    if (estaSeleccionado) {
      nuevosCanales = datosFormulario.canales.filter((c) => c !== canal);
    } else {
      nuevosCanales = [...datosFormulario.canales, canal];
    }

    setDatosFormulario({
      ...datosFormulario,
      canales: nuevosCanales,
    });
  };

  const manejarSiguiente = () => {
    if (pasoActual === 'plantilla' || pasoActual === 'canales') {
      const siguienteIndice = indicePasoActual + 1;
      if (siguienteIndice < pasos.length) {
        setPasoActual(pasos[siguienteIndice]);
      }
    } else {
      setCanalesVisitados(new Set(canalesVisitados).add(pasoActual as TipoCanal));

      if (esUltimoPaso) {
        manejarEnvio();
      } else {
        const siguienteIndice = indicePasoActual + 1;
        setPasoActual(pasos[siguienteIndice]);
      }
    }
  };

  const manejarAtras = () => {
    if (indicePasoActual > 0) {
      setPasoActual(pasos[indicePasoActual - 1]);
    }
  };

  const manejarEnvio = () => {
    console.log('Enviando mensaje a:', usuario);
    console.log('Datos del formulario:', datosFormulario);
    setPasoActual('exito');
  };

  const manejarCerrar = () => {
    setDatosFormulario({
      plantilla: '',
      canales: [],
      datos: {
        sms: '',
        correo: { asunto: '', mensaje: '' },
        whatsapp: '',
      },
    });
    setPasoActual('plantilla');
    setCanalesVisitados(new Set());
    alCerrar();
  };

  const puedeContinuar = (): boolean => {
    if (pasoActual === 'plantilla') {
      return datosFormulario.plantilla !== '';
    }
    if (pasoActual === 'canales') {
      return datosFormulario.canales.length > 0;
    }
    if (pasoActual === 'sms') {
      return datosFormulario.datos.sms.trim() !== '';
    }
    if (pasoActual === 'email') {
      return (
        datosFormulario.datos.correo.asunto.trim() !== '' &&
        datosFormulario.datos.correo.mensaje.trim() !== ''
      );
    }
    if (pasoActual === 'whatsapp') {
      return datosFormulario.datos.whatsapp.trim() !== '';
    }
    return true;
  };

  if (!abierto || !usuario) return null;

  return (
    <AnimatePresence>
      {abierto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={manejarCerrar}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm"
          />

          <div className="flex items-center justify-center p-4 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-3xl bg-white rounded-2xl shadow-lg overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {pasoActual !== 'exito' && (
                <>
                  <div className="relative bg-white border-b border-slate-200 px-12 py-8">
                    <button
                      onClick={manejarCerrar}
                      className="absolute top-4 right-4 p-1.5 hover:bg-slate-100 rounded-lg transition-colors duration-150"
                    >
                      <X size={20} className="text-slate-600" />
                    </button>

                    <div className="flex-1 pr-8">
                      <h2 className="text-lg font-semibold text-slate-900 mb-0.5">
                        Enviar Mensaje a {usuario.nombre}
                      </h2>
                      <p className="text-slate-500 text-xs">{usuario.correo}</p>
                    </div>

                    <div className="flex items-center gap-2 mt-4">
                      {pasos.map((paso, indice) => {
                        const estaActivo = indice === indicePasoActual;
                        const estaCompletado = indice < indicePasoActual;

                        return (
                          <div key={paso} className="flex items-center gap-1.5">
                            <div
                              className={`
                                flex items-center justify-center w-6 h-6 rounded-full text-xs font-semibold transition-all
                                ${
                                  estaActivo
                                    ? 'bg-amber-700 text-white'
                                    : estaCompletado
                                    ? 'bg-amber-600 text-white'
                                    : 'bg-slate-200 text-slate-600'
                                }
                              `}
                            >
                              {indice + 1}
                            </div>
                            {indice < pasos.length - 1 && (
                              <div className="w-6 h-0.5 bg-slate-300" />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="px-12 py-14 min-h-[550px] bg-white">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={pasoActual}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.25 }}
                      >
                        {pasoActual === 'plantilla' && (
                          <PasoPlantilla
                            plantillaSeleccionada={datosFormulario.plantilla}
                            alSeleccionarPlantilla={manejarSeleccionPlantilla}
                          />
                        )}

                        {pasoActual === 'canales' && (
                          <PasoCanales
                            canalesSeleccionados={datosFormulario.canales}
                            alAlternarCanal={manejarAlternarCanal}
                          />
                        )}

                        {pasoActual === 'sms' && (
                          <PasoConfiguracion
                            canal="sms"
                            valorSms={datosFormulario.datos.sms}
                            valorCorreo={datosFormulario.datos.correo}
                            valorWhatsapp={datosFormulario.datos.whatsapp}
                            alCambiarSms={(valor) =>
                              setDatosFormulario({
                                ...datosFormulario,
                                datos: { ...datosFormulario.datos, sms: valor },
                              })
                            }
                            alCambiarCorreo={(valor) =>
                              setDatosFormulario({
                                ...datosFormulario,
                                datos: { ...datosFormulario.datos, correo: valor },
                              })
                            }
                            alCambiarWhatsapp={(valor) =>
                              setDatosFormulario({
                                ...datosFormulario,
                                datos: { ...datosFormulario.datos, whatsapp: valor },
                              })
                            }
                          />
                        )}

                        {pasoActual === 'email' && (
                          <PasoConfiguracion
                            canal="email"
                            valorSms={datosFormulario.datos.sms}
                            valorCorreo={datosFormulario.datos.correo}
                            valorWhatsapp={datosFormulario.datos.whatsapp}
                            alCambiarSms={(valor) =>
                              setDatosFormulario({
                                ...datosFormulario,
                                datos: { ...datosFormulario.datos, sms: valor },
                              })
                            }
                            alCambiarCorreo={(valor) =>
                              setDatosFormulario({
                                ...datosFormulario,
                                datos: { ...datosFormulario.datos, correo: valor },
                              })
                            }
                            alCambiarWhatsapp={(valor) =>
                              setDatosFormulario({
                                ...datosFormulario,
                                datos: { ...datosFormulario.datos, whatsapp: valor },
                              })
                            }
                          />
                        )}

                        {pasoActual === 'whatsapp' && (
                          <PasoConfiguracion
                            canal="whatsapp"
                            valorSms={datosFormulario.datos.sms}
                            valorCorreo={datosFormulario.datos.correo}
                            valorWhatsapp={datosFormulario.datos.whatsapp}
                            alCambiarSms={(valor) =>
                              setDatosFormulario({
                                ...datosFormulario,
                                datos: { ...datosFormulario.datos, sms: valor },
                              })
                            }
                            alCambiarCorreo={(valor) =>
                              setDatosFormulario({
                                ...datosFormulario,
                                datos: { ...datosFormulario.datos, correo: valor },
                              })
                            }
                            alCambiarWhatsapp={(valor) =>
                              setDatosFormulario({
                                ...datosFormulario,
                                datos: { ...datosFormulario.datos, whatsapp: valor },
                              })
                            }
                          />
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div className="flex flex-col items-center justify-center gap-3 px-12 py-8 bg-slate-50 border-t border-slate-200">
                    <button
                      onClick={manejarSiguiente}
                      disabled={!puedeContinuar()}
                      className={`
                        inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg font-medium text-sm transition-all w-full
                        ${
                          puedeContinuar()
                            ? 'bg-amber-700 text-white hover:bg-amber-800 active:scale-95'
                            : 'bg-slate-300 text-slate-500 cursor-not-allowed'
                        }
                      `}
                    >
                      {esUltimoPaso ? (
                        <>
                          <Send size={18} />
                          Enviar
                        </>
                      ) : (
                        <>
                          Siguiente
                          <ArrowRight size={18} />
                        </>
                      )}
                    </button>

                    <button
                      onClick={manejarAtras}
                      disabled={esPrimerPaso}
                      className={`
                        inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg font-medium text-sm transition-all w-full
                        ${
                          esPrimerPaso
                            ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                            : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                        }
                      `}
                    >
                      <ArrowLeft size={18} />
                      Atrás
                    </button>
                  </div>
                </>
              )}

              {pasoActual === 'exito' && (
                <div className="px-6 py-12 bg-white min-h-[500px]">
                  <div className="text-center space-y-6">
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{
                        delay: 0.1,
                        type: 'spring',
                        stiffness: 200,
                        damping: 15
                      }}
                      className="inline-flex items-center justify-center w-24 h-24 bg-amber-100 rounded-full"
                    >
                      <CheckCircle className="text-amber-700" size={56} strokeWidth={2} />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      <h2 className="text-3xl font-bold text-slate-900 mb-2">
                        ¡Mensaje Enviado!
                      </h2>
                      <p className="text-slate-600 text-lg">
                        Se ha enviado exitosamente a {usuario.nombre}
                      </p>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                      className="bg-white border-2 border-amber-200 rounded-xl p-6 text-left max-w-sm mx-auto shadow-sm"
                    >
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-sm font-semibold text-slate-700">Destinatario:</span>
                          <span className="text-sm text-slate-900">{usuario.nombre}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm font-semibold text-slate-700">Email:</span>
                          <span className="text-sm text-slate-600">{usuario.correo}</span>
                        </div>
                        <div className="flex justify-between items-start">
                          <span className="text-sm font-semibold text-slate-700">Canales:</span>
                          <div className="flex flex-wrap gap-2 justify-end">
                            {datosFormulario.canales.map((c) => (
                              <span
                                key={c}
                                className="px-3 py-1 bg-amber-100 text-amber-800 text-xs font-semibold rounded"
                              >
                                {c === 'sms' ? 'SMS' : c === 'email' ? 'Email' : 'WhatsApp'}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>

                    <motion.button
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.7 }}
                      onClick={manejarCerrar}
                      className="px-8 py-3 bg-gradient-to-r from-amber-700 to-amber-800 text-white font-semibold rounded-lg hover:from-amber-800 hover:to-amber-900 transition-all hover:shadow-lg active:scale-95"
                    >
                      Cerrar
                    </motion.button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
