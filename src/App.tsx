import { useState } from 'react';
import type { Usuario } from './types';
import { TablaUsuarios } from './components/TablaUsuarios';
import { ModalAsistente } from './components/ModalAsistente';

const usuarios: Usuario[] = [
  {
    id: 1,
    nombre: 'Karla Carrillo',
    correo: 'karla.carrillo@gmail.com',
    telefono: '+51 987 654 321',
  },
  {
    id: 2,
    nombre: 'Josue Gonzales',
    correo: 'josue.gonzales@gmail.com',
    telefono: '+51 981 234 567',
  },
  {
    id: 3,
    nombre: 'Allison Flores',
    correo: 'allison.flores@gmail.com',
    telefono: '+51 989 876 543',
  },
  {
    id: 4,
    nombre: 'Abner Alarcon',
    correo: 'abner.alarcon@gmail.com',
    telefono: '+51 996 543 210',
  },
];

function App() {
  const [modalAbierto, setModalAbierto] = useState(false);
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState<Usuario | null>(null);

  const manejarEnviarMensaje = (usuario: Usuario) => {
    setUsuarioSeleccionado(usuario);
    setModalAbierto(true);
  };

  const manejarCerrarModal = () => {
    setModalAbierto(false);
    setUsuarioSeleccionado(null);
  };

  return (
    <div>
      <TablaUsuarios usuarios={usuarios} alEnviarMensaje={manejarEnviarMensaje} />
      <ModalAsistente
        abierto={modalAbierto}
        alCerrar={manejarCerrarModal}
        usuario={usuarioSeleccionado}
      />
    </div>
  );
}

export default App;
