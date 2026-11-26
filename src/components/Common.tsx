import { Link, Navigate, Outlet, useNavigate } from 'react-router-dom';
import type { Resource } from '../types';
import { value } from '../types';
import { UI, FIELD, EXTRA } from '../api/config';

export function ProtectedRoute() {
  return localStorage.getItem('token') ? <Outlet /> : <Navigate to="/login" replace />;
}
export function Layout() {
  const navigate = useNavigate();
  function logout() { localStorage.removeItem('token'); navigate('/login', { replace: true }); }
  return <><nav className="border-b bg-white"><div className="mx-auto flex max-w-5xl flex-wrap items-center gap-4 p-4">
    <Link to="/dashboard" className="font-bold text-blue-800">{UI.title}</Link>
    <Link to={UI.myRoute}>{UI.myOperations}</Link><button className="secondary ml-auto" onClick={logout}>Cerrar sesión</button>
  </div></nav><main className="mx-auto max-w-5xl p-4"><Outlet /></main></>;
}
export function QueryState({ loading, error, empty, retry }: { loading: boolean; error: string; empty?: boolean; retry: () => void }) {
  if (loading) return <p role="status">Cargando...</p>;
  if (error) return <div role="alert" className="panel"><p className="error">{error}</p><button className="secondary mt-2" onClick={retry}>Reintentar</button></div>;
  if (empty) return <p>No hay registros.</p>;
  return null;
}
export function ResourceFields({ room }: { room: Resource }) {
  return <>{EXTRA.map(field => <p key={field.key}>{field.label}: {value(room, field.key)}</p>)}
</>;
}
export function ResourceCard({ room }: { room: Resource }) {
  return <article className="panel space-y-2"><h2 className="text-lg font-semibold">{value(room, FIELD.name)}</h2>
    <ResourceFields room={room}/><Link className="link" to={`${UI.detailRoute}/${value(room, FIELD.id)}`}>Ver detalle</Link></article>;
}
