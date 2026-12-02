import { Dispatch, SetStateAction } from 'react';
type FilterType = 'text' | 'raw' | 'lookup' | 'select' | 'checkbox';
export declare const useFilterHandler: <T extends Record<string, any>>(setFilter: Dispatch<SetStateAction<T>>) => {
    handleFilterChange: (key: keyof T, type: FilterType, mapValue?: (val: any, data?: any) => string | boolean) => (a: any, b?: any) => void;
};
export {};
