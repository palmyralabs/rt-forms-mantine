import { ReactNode } from 'react';
interface SearchFilterFieldProps {
    attribute: string;
    placeholder?: string;
    filter: any;
    setFilter: any;
    handleFilterChange: any;
    filterType?: string;
    clearable?: boolean;
    leftIcon?: ReactNode;
    minChars?: number;
    size?: string;
    variant?: string;
    className?: string;
    onClear?: () => void;
}
declare const SearchFilterField: (props: SearchFilterFieldProps) => import('react').JSX.Element;
export { SearchFilterField };
export type { SearchFilterFieldProps };
