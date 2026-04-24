import { useEffect } from 'react';
import { AsyncOptions } from './types';
import { useAsyncExecutor } from './useAsyncExecutor';
import { useAsyncState } from './useAsyncState';

export function useAsync<TData, TVars = void>(options: AsyncOptions<TData, TVars>) {
    const state = useAsyncState<TData>();
    const executor = useAsyncExecutor<TData, TVars>(options, state);

    useEffect(() => {
        if (!options.asyncFn || !options.enabled) return;
        executor.execute(undefined as TVars);
    }, [...options.deps, options.enabled]);

    return { ...executor, ...state };
}
