import { useCallback, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api, getError } from '../api/axios';
import { PATH, FORM, FIELD, RULE, UI } from '../api/config';
import { useLoad } from '../hooks/useLoad';
import { QueryState, ResourceFields } from '../components/Common';
import type { Resource } from '../types';
import { value } from '../types';
import { validateInput } from '../validation';

export function Detail() {
  const { id = '' } = useParams();
  const [input, setInput] = useState('');
  const [fieldError, setFieldError] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [busy, setBusy] = useState(false);
  const fetchData = useCallback(async () => (await api.get<Resource>(PATH.detail(id))).data, [id]);
  const { data, loading, error: loadError, reload } = useLoad(fetchData);
  const blocked = !!data && value(data, RULE.blockedField) === RULE.blockedValue;

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy || blocked) return;
    setFieldError('');
    setError('');
    setSuccess('');
    const result = validateInput(input, FORM.kind, FORM.min, FORM.max);
    if (result.error !== undefined) {
      setFieldError(result.error);
      return;
    }
    setBusy(true);
    try {
      await api.post(PATH.create(id), { [FORM.key]: result.value });
      setSuccess(UI.success);
      setInput('');
      reload();
    } catch (e) {
      const err = getError(e);
      setError(err.status === 409 && err.code === RULE.blockedCode ? RULE.blockedMessage : err.message);
      if (err.status === 409) reload();
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <Link className="link" to="/dashboard">Volver al dashboard</Link>
      <h1 className="my-4 text-2xl font-bold">{UI.detail}</h1>
      {success && <p role="status" className="mb-3 text-green-700">{success}</p>}
      {error && <p role="alert" className="error mb-3">{error}</p>}
      <QueryState loading={loading} error={loadError} retry={reload} />
      {!loading && !loadError && data && (
        <div className="panel space-y-3">
          <h2 className="text-xl font-semibold">{value(data, FIELD.name)}</h2>
          <p>{value(data, FIELD.description)}</p>
          <ResourceFields room={data} />
          <form onSubmit={submit} className="space-y-2" noValidate>
            <label className="block" htmlFor="request-value">{FORM.label}</label>
            {FORM.kind === 'text' ? (
              <textarea id="request-value" className="field" rows={4} value={input}
                onChange={e => setInput(e.target.value)} aria-invalid={!!fieldError} />
            ) : (
              <input id="request-value" className="field" type="number" step="1" min={FORM.min} max={FORM.max}
                value={input} onChange={e => setInput(e.target.value)} aria-invalid={!!fieldError} />
            )}
            <p className="text-sm text-slate-600">
              {FORM.kind === 'text' ? `${input.trim().length} caracteres (${FORM.min}–${FORM.max})` : `Entero entre ${FORM.min} y ${FORM.max}`}
            </p>
            {fieldError && <p role="alert" className="error">{fieldError}</p>}
            {blocked && <p className="error">{RULE.blockedMessage}</p>}
            <button className="btn" disabled={busy || blocked}>{busy ? 'Enviando...' : UI.submit}</button>
          </form>
        </div>
      )}
    </>
  );
}
