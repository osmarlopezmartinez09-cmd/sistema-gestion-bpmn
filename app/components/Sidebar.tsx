import { Link } from "react-router-dom";
import { LayoutDashboard, Workflow, Users, FileText, BarChart3, Settings } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-gray-900 text-white h-screen p-4">
      <h1 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <LayoutDashboard size={24} /> Sistema Administrativo
      </h1>
      <nav className="space-y-2">
        <Link to="/dashboard" className="flex items-center gap-2 hover:bg-gray-700 p-2 rounded">
          <LayoutDashboard size={18} /> Dashboard
        </Link>
        <Link to="/procesos" className="flex items-center gap-2 hover:bg-gray-700 p-2 rounded">
          <Workflow size={18} /> Procesos BPMN
        </Link>
        <Link to="/usuarios" className="flex items-center gap-2 hover:bg-gray-700 p-2 rounded">
          <Users size={18} /> Usuarios
        </Link>
        <Link to="/reportes" className="flex items-center gap-2 hover:bg-gray-700 p-2 rounded">
          <BarChart3 size={18} /> Reportes
        </Link>
        <Link to="/configuracion" className="flex items-center gap-2 hover:bg-gray-700 p-2 rounded">
          <Settings size={18} /> Configuración
        </Link>
      </nav>
    </aside>
  );
}
