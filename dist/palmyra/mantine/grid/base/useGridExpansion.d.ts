import { ReactNode, RefObject } from 'react';
interface IGridExpandRef {
    expand: (id: any) => void;
    collapse: (id: any) => void;
    toggle: (id: any) => void;
    expandAll: () => void;
    collapseAll: () => void;
    isExpanded: (id: any) => boolean;
}
interface IGridExpansionProps {
    expandable?: boolean;
    getSubRows?: (row: any) => any[];
    childrenKey?: string;
    loadChildren?: (row: any) => Promise<any[]>;
    renderDetail?: (row: any) => ReactNode;
    getRowCanExpand?: (row: any) => boolean;
    accordion?: boolean;
    expandOnRowClick?: boolean;
    treeLines?: boolean;
    expanded?: boolean | Record<string, boolean>;
    defaultExpanded?: boolean | Record<string, boolean>;
    expandPosition?: 'first' | 'last';
    onExpandedChange?: (expanded: any) => void;
    expandRef?: RefObject<IGridExpandRef>;
}
interface IGridExpansionInput extends IGridExpansionProps {
    idKey: string;
}
declare const useGridExpansion: (opts: IGridExpansionInput) => {
    enabled: boolean;
    isTree: boolean;
    getTableOptions: () => {
        meta: {
            renderDetail: (row: any) => ReactNode;
            expandOnRowClick: boolean;
            onRowToggle: (row: any) => void;
        };
        getSubRows?: (originalRow: any) => any[];
        state: {
            expanded: any;
        };
        onExpandedChange: (updater: any) => void;
        getExpandedRowModel: (table: import('@tanstack/table-core').Table<unknown>) => () => import('@tanstack/table-core').RowModel<unknown>;
        getRowCanExpand: (row: any) => boolean;
    };
    preProcessColumns: (columnDefs: any[]) => void;
    decorateData: (data: any[]) => any[];
    childrenState: Record<string, any[]>;
    expanded: any;
    api: IGridExpandRef;
};
export { useGridExpansion };
export type { IGridExpansionInput, IGridExpansionProps, IGridExpandRef };
