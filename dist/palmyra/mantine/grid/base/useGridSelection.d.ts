interface IGridSelectionInput {
    selectable?: 'single' | 'multi' | boolean;
    idKey: string;
    dataRef: {
        current: any[];
    };
    position?: 'first' | 'last';
    maxSelected?: number;
    defaultSelectedIds?: (string | number)[];
    defaultSelected?: (row: any) => boolean;
    defaultSelectBy?: {
        attribute: string;
        values: any[];
    };
    isRowSelectable?: (row: any) => boolean;
    getTotalRecords?: () => number;
    fetchAllRows?: () => Promise<any[]>;
    onSelectionChange?: (rows: any[]) => void;
}
declare const useGridSelection: (opts: IGridSelectionInput) => {
    enabled: boolean;
    multi: boolean;
    getTableOptions: () => {
        state: {
            rowSelection: Record<string, boolean>;
        };
        enableRowSelection: (row: any) => boolean;
        enableMultiRowSelection: boolean;
        onRowSelectionChange: (updater: any) => void;
        getRowId: (row: any) => string;
        getFilteredRowModel: (table: import('@tanstack/table-core').Table<unknown>) => () => import('@tanstack/table-core').RowModel<unknown>;
        debug: boolean;
    };
    preProcessColumns: (columnDefs: any[]) => void;
    selectedRows: any[];
    selectedIds: string[];
    clear: () => void;
    selectIds: (ids: (string | number)[]) => void;
    selectAllPages: () => Promise<void>;
    allPagesSelected: boolean;
    atCap: boolean;
    banner: {
        showSelectAll: boolean;
        showClearAll: boolean;
        total: number;
        pageCount: number;
        loading: boolean;
        onSelectAll: () => Promise<void>;
        onClear: () => void;
    };
};
export { useGridSelection };
export type { IGridSelectionInput };
