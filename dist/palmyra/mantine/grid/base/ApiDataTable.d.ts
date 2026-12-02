import { ApiDataTableOptions, IPageQueryable } from '@palmyralabs/rt-forms';
import { RefObject } from 'react';
import { IGridInlineEditProps } from './useGridInlineEdit';
import { IGridExpansionProps } from './useGridExpansion';
type AggSpec = 'sum' | 'avg' | 'count' | 'min' | 'max' | ((rows: any[], attribute: string) => any);
type SelectionRefValue = {
    selectedRows: any[];
    selectedIds: string[];
    clear: () => void;
    selectIds: (ids: (string | number)[]) => void;
    selectAllPages: () => Promise<void>;
};
type SelectionProps = {
    selectable?: 'single' | 'multi' | boolean;
    idProperty?: string;
    checkboxPosition?: 'first' | 'last';
    selectAllPages?: boolean;
    maxSelected?: number;
    defaultSelectedIds?: (string | number)[];
    defaultSelected?: (row: any) => boolean;
    defaultSelectBy?: {
        attribute: string;
        values: any[];
    };
    isRowSelectable?: (row: any) => boolean;
    onSelectionChange?: (rows: any[]) => void;
    selectionRef?: RefObject<SelectionRefValue>;
};
type ExpansionProps = IGridExpansionProps;
declare function ApiDataTable(props: ApiDataTableOptions & SelectionProps & IGridInlineEditProps & ExpansionProps & {
    ref?: RefObject<IPageQueryable>;
    tableRef?: RefObject<any>;
    tableOptions?: any;
    onTableReady?: (table: any) => void;
    loadingOverlay?: boolean;
    loader?: any;
    loadingText?: string;
    aggregations?: Record<string, AggSpec>;
    summaryLabel?: string;
    groupBy?: string;
    groupCollapsible?: boolean;
    defaultCollapsedGroups?: string[];
    transformResult?: (data: any) => {
        result: any[];
        total?: number;
    };
    transformRequest?: (config: any) => any;
    columnPinning?: {
        left?: string[];
        right?: string[];
    };
    rowPinning?: {
        top?: string[];
        bottom?: string[];
    };
    stickyHeader?: boolean;
    maxHeight?: number | string;
}): import('react').JSX.Element;
export { ApiDataTable };
