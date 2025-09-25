export function meta() {
  return [{ title: "Usuarios" }];
}

export default function Usuarios() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Usuarios</h1>
      <p className="mt-2 text-gray-600">
        Administración de cuentas de usuarios de la institución.
      </p>
    </div>
  );
}
