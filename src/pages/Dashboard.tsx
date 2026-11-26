import { useCallback, useState } from 'react';
import { api } from '../api/axios';
import { PATH, UI, FIELD } from '../api/config';
import { useLoad } from '../hooks/useLoad';
import { QueryState, ResourceCard } from '../components/Common';
import type { Resource, Page } from '../types';
export function Dashboard() {
  const [page, setPage] = useState(1);
  const fetchData = useCallback(async () => (await api.get<Page<Resource>>(PATH.list, { params: { page, size: 5 } })).data, [page]);
  const { data, loading, error, reload } = useLoad(fetchData);
  const total = data?.totalPages ?? 0;
  return <><h1 className="mb-4 text-2xl font-bold">{UI.catalog}</h1><QueryState loading={loading} error={error} empty={!data?.items.length} retry={reload}/>
    {!loading && !error && data && <><div className="grid gap-3 sm:grid-cols-2">{data.items.map(room => <ResourceCard key={String(room[FIELD.id])} room={room}/>)}</div>
    <div className="mt-5 flex items-center justify-between gap-2"><button className="secondary" disabled={page <= 1} onClick={() => setPage(p => p - 1)}>Anterior</button><span>Página {total === 0 ? 0 : page} de {total}</span><button className="secondary" disabled={page >= total} onClick={() => setPage(p => p + 1)}>Siguiente</button></div></>}
  </>;
}
