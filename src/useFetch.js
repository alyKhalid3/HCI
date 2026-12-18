import { useCallback, useEffect, useState } from 'react';

// Runs an async function and tracks its data / error / loading state.
// Call `reload()` after a change: it refreshes the data without
// flashing the loading spinner, because the old data stays on screen.
export function useFetch(fetcher, deps = []) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  const reload = useCallback(async () => {
    setError(null);
    try {
      setData(await fetcher());
    } catch (err) {
      setError(err.message);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  // First load, and again whenever `deps` change (e.g. a new :id in the URL).
  useEffect(() => {
    setData(null);
    reload();
  }, [reload]);

  return { data, error, loading: !data && !error, reload };
}
