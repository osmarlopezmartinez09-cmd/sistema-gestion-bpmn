export function meta() {
  return [{ title: "Login" }];
}

export default function Login() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Iniciar Sesión</h1>
      <p className="mt-2 text-gray-600">Accede al sistema con tus credenciales.</p>
    </div>
  );
}
