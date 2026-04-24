import { useCallback } from 'react';
import { AsyncCallbackOptions, ReturnUseAsyncState } from './types';

export function useAsyncExecutor<TData, TVars>(
    { retry = 0, retryDelay = 1000, ...options }: AsyncCallbackOptions<TData, TVars>,
    state: ReturnUseAsyncState<TData>,
) {
    const execute = useCallback(
        async (vars: TVars) => {
            state.setIsPending(true);
            state.setIsError(false);
            state.setIsSuccess(false);

            try {
                const data = await options.asyncFn(vars);
                state.setData(data);
                options.onSuccess?.(data, vars);
            } catch (error) {
                state.setIsError(true);
                options.onError?.(error);
            } finally {
                state.setIsPending(false);
            }
        },
        [options.asyncFn],
    );

    const executeWithRetry = useCallback(async (vars: TVars) => {
        const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

        for (let attempt = 0; attempt <= retry; attempt++) {
            try {
                await execute(vars);
                return;
            } catch (error) {
                if (attempt >= retry) {
                    throw error;
                }
                await delay(retryDelay);
            }
        }
    }, []);

    return { execute, executeWithRetry };
}
