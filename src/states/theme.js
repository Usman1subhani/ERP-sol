import { useMemo } from 'react';
import useSWR, { mutate } from 'swr';

const initialState = {
    theme: localStorage.getItem('app-theme') || 'default'
};

export const endpoints = {
    key: 'api/theme'
};

export function useGetTheme() {
    const { data, isLoading } = useSWR(endpoints.key, () => {
        const savedTheme = localStorage.getItem('app-theme');
        return { theme: savedTheme || 'default' };
    }, {
        revalidateIfStale: false,
        revalidateOnFocus: false,
        revalidateOnReconnect: false
    });

    const memoizedValue = useMemo(
        () => ({
            theme: data?.theme || 'default',
            themeLoading: isLoading
        }),
        [data, isLoading]
    );

    return memoizedValue;
}

export function handlerThemeChange(theme) {
    localStorage.setItem('app-theme', theme);
    mutate(
        endpoints.key,
        () => {
            return { theme };
        },
        false
    );
}
