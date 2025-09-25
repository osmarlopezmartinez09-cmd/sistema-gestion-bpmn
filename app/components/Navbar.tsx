export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white px-6 py-3 shadow-md flex justify-between items-center">
      <h1 className="text-lg font-bold">Mi Sistema</h1>
      <button className="bg-red-500 px-3 py-1 rounded">Cerrar Sesión</button>
    </nav>
  );
}
