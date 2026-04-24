import { useAsync } from './useAsync';
import { useAsyncState } from './useAsyncState';

export interface AsyncBaseOptions<TData, TVars> {
    onError?: (error: unknown) => void;
    onSuccess?: (data: TData, vars: TVars) => void;
    retry?: number;
    retryDelay?: number;
}

export interface AsyncOptions<TData, TVars = void> extends AsyncBaseOptions<TData, TVars> {
    asyncFn: (vars: TVars) => Promise<TData>;
    deps: any[];
    enabled?: boolean;
}

export interface AsyncCallbackOptions<TData, TVars> extends AsyncBaseOptions<TData, TVars> {
    asyncFn: (vars: TVars) => Promise<TData>;
}

export interface AsyncState<TData> {
    data: TData | undefined;
    error: unknown | null;
    isPending: boolean;
    isSuccess: boolean;
    isError: boolean;
    setData: (data: TData | undefined) => void;
    setError: (error: unknown) => void;
    setIsError: (error: boolean) => void;
    setIsPending: (pending: boolean) => void;
    setIsSuccess: (success: boolean) => void;
}

export interface AsyncStateReturn<TData> extends AsyncState<TData> {
    reset: () => void;
}

export type ReturnUseAsync = ReturnType<typeof useAsync>;
export type ReturnUseAsyncState<TData> = ReturnType<typeof useAsyncState<TData>>;
