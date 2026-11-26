import { useEffect, useState } from 'react';
import { getError } from '../api/axios';

export function useLoad<T>(fetchData: () => Promise<T>) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [version, setVersion] = useState(0);
  useEffect(() => {
    let active = true;
    setLoading(true); setError('');
    fetchData().then(result => { if (active) setData(result); })
      .catch(e => { if (active) setError(getError(e).message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [fetchData, version]);
  return { data, loading, error, reload: () => { setLoading(true); setVersion(v => v + 1); } };
}
