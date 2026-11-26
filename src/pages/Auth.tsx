import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api, getError } from '../api/axios';
import { PATH } from '../api/config';
const validEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);

export function Register() {
  const [name, setName] = useState(''); const [email, setEmail] = useState(''); const [password, setPassword] = useState('');
  const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  async function submit(e: FormEvent) {
    e.preventDefault(); setError('');
    if (!name.trim() || name.trim().length > 100) return setError('Nombre requerido (máximo 100 caracteres).');
    if (!validEmail(email.trim())) return setError('Correo inválido.');
    if (password.length < 8 || password.length > 72) return setError('Contraseña de 8 a 72 caracteres.');
    setBusy(true);
    try { await api.post(PATH.register, { name: name.trim(), email: email.trim(), password }); navigate('/login', { replace: true }); }
    catch (e) { setError(getError(e).message); } finally { setBusy(false); }
  }
  return <main className="panel mx-auto mt-12 max-w-md"><h1 className="mb-4 text-2xl font-bold">Registro</h1><form className="space-y-3" onSubmit={submit} noValidate>
    <label className="block">Nombre<input className="field" value={name} onChange={e => setName(e.target.value)} /></label>
    <label className="block">Correo<input className="field" type="email" value={email} onChange={e => setEmail(e.target.value)} /></label>
    <label className="block">Contraseña<input className="field" type="password" value={password} onChange={e => setPassword(e.target.value)} /></label>
    {error && <p role="alert" className="error">{error}</p>}<button className="btn w-full" disabled={busy}>{busy ? 'Registrando...' : 'Registrarme'}</button>
  </form><p className="mt-4">¿Ya tienes cuenta? <Link className="link" to="/login">Iniciar sesión</Link></p></main>;
}

export function Login() {
  const [email, setEmail] = useState(''); const [password, setPassword] = useState('');
  const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  async function submit(e: FormEvent) {
    e.preventDefault(); setError('');
    if (!validEmail(email.trim()) || !password) return setError('Completa tus credenciales.');
    setBusy(true);
    try { const { data } = await api.post<{ token: string }>(PATH.login, { email: email.trim(), password }); localStorage.setItem('token', data.token); navigate('/dashboard', { replace: true }); }
    catch (e) { setError(getError(e).message); } finally { setBusy(false); }
  }
  return <main className="panel mx-auto mt-12 max-w-md"><h1 className="mb-4 text-2xl font-bold">Iniciar sesión</h1><form className="space-y-3" onSubmit={submit} noValidate>
    <label className="block">Correo<input className="field" type="email" value={email} onChange={e => setEmail(e.target.value)} /></label>
    <label className="block">Contraseña<input className="field" type="password" value={password} onChange={e => setPassword(e.target.value)} /></label>
    {error && <p role="alert" className="error">{error}</p>}<button className="btn w-full" disabled={busy}>{busy ? 'Ingresando...' : 'Ingresar'}</button>
  </form><p className="mt-4"><Link className="link" to="/register">Registrarme</Link></p></main>;
}
