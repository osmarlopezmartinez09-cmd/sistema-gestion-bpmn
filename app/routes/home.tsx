export function meta() {
  return [
    { title: "Sistema - Inicio" },
    { name: "description", content: "Página principal del sistema" },
  ];
}

export default function Home() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Bienvenido al Sistema</h1>
      <p className="mt-2 text-gray-600">
        Selecciona una opción del menú lateral para comenzar.
      </p>
    </div>
  );
}
