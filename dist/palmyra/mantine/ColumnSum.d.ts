import { ColumnDefinition } from '@palmyralabs/rt-forms';
import { ReactNode } from 'react';
type AggregateType = 'sum' | 'avg' | 'min' | 'max' | 'count';
interface ColumnSumOptions {
    aggregate?: AggregateType;
    isPercentageAverage?: boolean;
    useNumberFormat?: boolean;
    showLabel?: boolean;
    decimals?: number;
    currency?: string;
    locale?: string;
    label?: string;
    className?: string;
    format?: (value: number, column: ColumnDefinition) => ReactNode;
}
declare function columnSum(arg1?: boolean | ColumnSumOptions, useNumberFormat?: boolean, showLabel?: boolean): (column: ColumnDefinition) => (info: any) => import('react').JSX.Element;
declare const staticFooter: (text?: string) => () => () => import('react').JSX.Element;
export { columnSum, staticFooter };
export type { ColumnSumOptions, AggregateType };
