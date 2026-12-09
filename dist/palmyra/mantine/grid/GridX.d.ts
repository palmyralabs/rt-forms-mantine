import { GridXOptions, IPageQueryable } from '@palmyralabs/rt-forms';
import { TableOptions } from '@tanstack/react-table';
import { JSX, ReactNode, RefObject } from 'react';
import { FilterCombiner, FilterEvent, IFilterGroupController } from './base/useFilterGroups';
import { IGridInlineEditProps } from './base/useGridInlineEdit';
import { IGridExpansionProps } from './base/useGridExpansion';
type GridXExtraProps = {
    onFetchFailure?: (error: any) => void;
} & {
    filter?: any;
} & {
    filterStrategy?: FilterCombiner;
} & {
    onFilterEvent?: (event: FilterEvent) => void;
} & {
    filterControllerRef?: RefObject<IFilterGroupController | null>;
} & {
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
    selectionRef?: RefObject<{
        selectedRows: any[];
        selectedIds: string[];
        clear: () => void;
        selectIds: (ids: (string | number)[]) => void;
        selectAllPages: () => Promise<void>;
    }>;
    paginationPosition?: 'top' | 'bottom' | 'both';
    loadingOverlay?: boolean;
    loader?: ReactNode;
    loadingText?: string;
    paginationOptions?: {
        variant?: 'default' | 'secondary';
        mode?: 'pages' | 'loadMore';
        loadMoreLabel?: string;
        endLabel?: string;
        compact?: boolean;
        responsive?: boolean;
        pageSizePosition?: 'left' | 'right';
        keyboardNavigation?: boolean;
        showGoTo?: boolean;
        disableOnLoading?: boolean;
        showRange?: boolean;
        showPageSize?: boolean;
        align?: 'left' | 'center' | 'right' | 'apart';
        size?: string;
        radius?: string;
        withEdges?: boolean;
        withControls?: boolean;
        siblings?: number;
        boundaries?: number;
        jumpInterval?: number;
        beforePageChange?: (page: number) => boolean;
        onPageChange?: (page: number) => void;
    };
    aggregations?: Record<string, 'sum' | 'avg' | 'count' | 'min' | 'max' | ((rows: any[], attribute: string) => any)>;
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
    quickSearch?: string | boolean;
    tableOptions?: Partial<TableOptions<any>>;
    persist?: {
        mode?: 'localStorage' | 'sessionStorage' | 'urlParams' | 'none';
        key?: string;
    };
} & IGridInlineEditProps & IGridExpansionProps;
type GridXProps<ControlPropsType> = Omit<GridXOptions<ControlPropsType>, 'quickSearch'> & {
    ref?: RefObject<IPageQueryable>;
} & GridXExtraProps;
declare function GridX<ControlPropsType>(props: GridXProps<ControlPropsType>): JSX.Element;
export { GridX };
export type { GridXProps, GridXExtraProps };
