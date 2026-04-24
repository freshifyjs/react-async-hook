import { useCallback, useState } from 'react';
import { AsyncStateReturn } from './types';

export function useAsyncState<TData>(): AsyncStateReturn<TData> {
    const [data, setData] = useState<TData | undefined>();
    const [error, setError] = useState<unknown | null>(null);
    const [isPending, setIsPending] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [isError, setIsError] = useState(false);

    const reset = useCallback(() => {
        setData(undefined);
        setError(null);
        setIsPending(false);
        setIsSuccess(false);
        setIsError(false);
    }, []);

    return {
        data,
        setData,
        error,
        setError,
        isPending,
        setIsPending,
        isSuccess,
        setIsSuccess,
        isError,
        setIsError,
        reset,
    };
}
