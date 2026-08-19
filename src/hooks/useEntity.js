import { useState, useEffect, useCallback } from 'react';

/**
 * Generic hook to fetch data using any API function.
 * @param {Function} apiFunction - The function from the api/ folder to call.
 * @param {Array} args - Arguments to pass to the apiFunction (e.g., [slug, filters]).
 */
export function useEntity(apiFunction, args = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Stringify args to deeply compare dependencies and prevent infinite re-renders
  const argsKey = JSON.stringify(args);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await apiFunction(...args);
      setData(result);
    } catch (err) {
      setError(err.message || 'A temporal anomaly disrupted the data retrieval.');
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [apiFunction, argsKey]);

  useEffect(() => {
    let isMounted = true;

    const load = async () => {
      setLoading(true);
      try {
        const result = await apiFunction(...args);
        if (isMounted) {
          setData(result);
          setError(null);
        }
      } catch (err) {
        if (isMounted) setError(err.message);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    load();

    return () => {
      isMounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [apiFunction, argsKey]);

  return { data, loading, error, refetch: fetchData };
}
