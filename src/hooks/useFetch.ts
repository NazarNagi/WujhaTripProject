import { useEffect, useState } from 'react';

type FetchState<T> = {
  data: T | null;
  isLoading: boolean;
  error: Error | null;
};

function useFetch<T>(url: string, options?: RequestInit): FetchState<T> {
  const [state, setState] = useState<FetchState<T>>({
    data: null,
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    let isMounted = true;

    async function fetchData() {
      setState((prev) => ({ ...prev, isLoading: true }));
      try {
        const response = await fetch(url, options);
        if (!response.ok) {
          throw new Error(`Request failed: ${response.status}`);
        }
        const json = (await response.json()) as T;
        if (isMounted) {
          setState({ data: json, isLoading: false, error: null });
        }
      } catch (error) {
        if (isMounted) {
          setState({ data: null, isLoading: false, error: error as Error });
        }
      }
    }

    fetchData();

    return () => {
      isMounted = false;
    };
  }, [url, options]);

  return state;
}

export default useFetch;
