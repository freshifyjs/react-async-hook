import { AsyncCallbackOptions } from './types';
import { useAsyncExecutor } from './useAsyncExecutor';
import { useAsyncState } from './useAsyncState';

export function useAsyncCallback<TData, TVars>(options: AsyncCallbackOptions<TData, TVars>) {
    const state = useAsyncState<TData>();
    const executor = useAsyncExecutor<TData, TVars>(options, state);

    return { ...executor, ...state };
}
