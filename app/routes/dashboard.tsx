export function meta() {
  return [{ title: "Dashboard" }];
}

export default function Dashboard() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p className="mt-2 text-gray-600">
        Resumen general de la gestión administrativa.
      </p>
    </div>
  );
}
