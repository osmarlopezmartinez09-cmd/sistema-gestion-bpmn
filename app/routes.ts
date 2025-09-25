import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  {
    path: "/",
    file: "layouts/RootLayout.tsx", // Layout con Sidebar
    children: [
      index("routes/home.tsx"), // Página principal
      route("dashboard", "routes/dashboard.tsx"),
      route("procesos", "routes/procesos.tsx"),       // BPMN
      route("usuarios", "routes/usuarios.tsx"),
      route("documentos", "routes/documentos.tsx"),
      route("reportes", "routes/reportes.tsx"),
      route("configuracion", "routes/configuracion.tsx"),
      route("login", "routes/login.tsx"),
    ],
  },
] satisfies RouteConfig;
