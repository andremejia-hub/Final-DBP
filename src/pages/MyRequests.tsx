import { useCallback, useState } from 'react';
import { api, getError } from '../api/axios';
import { PATH, UI, FIELD, RULE } from '../api/config';
import { useLoad } from '../hooks/useLoad';
import { QueryState } from '../components/Common';
import type { Operation } from '../types';
import { value } from '../types';
export function MyRequests() {
  const fetchData = useCallback(async () => (await api.get<Operation[]>(PATH.mine)).data, []);
  const { data, loading, error, reload } = useLoad(fetchData);
  const [busy, setBusy] = useState<number | null>(null); const [message, setMessage] = useState('');
  async function cancel(id: number) {
    if (!window.confirm(UI.confirm)) return;
    setBusy(id); setMessage('');
    try { await api.patch(PATH.transition(id)); setMessage(UI.transitionSuccess); reload(); }
    catch (e) { const err = getError(e); setMessage(err.status === 409 && err.code === RULE.invalidStateCode ? 'El registro cambió en el servidor.' : err.message); if (err.status === 409) reload(); }
    finally { setBusy(null); }
  }
  return <><h1 className="mb-4 text-2xl font-bold">{UI.myOperations}</h1>{message && <p role="status" className="mb-3">{message}</p>}
    <QueryState loading={loading} error={error} empty={!data?.length} retry={reload}/>
    {!loading && !error && <div className="space-y-3">{data?.map(op => <article className="panel" key={value(op, FIELD.operationId)}><h2 className="font-semibold">#{value(op, FIELD.operationId)} · {value(op, FIELD.operationName)}</h2><p>{value(op, FIELD.operationValue)}</p><p>Estado: {value(op, FIELD.operationStatus)}</p>{RULE.transitionEnabled && value(op, FIELD.operationStatus) === RULE.allowedStatus && <button className="secondary mt-2" disabled={busy !== null} onClick={() => cancel(Number(op[FIELD.operationId]))}>{UI.transitionLabel}</button>}</article>)}</div>}
  </>;
}
