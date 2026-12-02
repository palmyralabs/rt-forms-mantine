import { FieldOptions } from '@palmyralabs/rt-forms';
import { ReactNode, RefObject } from 'react';
interface IRowActionContext {
    row: any;
    id: string;
    editing: boolean;
    saving: boolean;
    edit: () => void;
    save: () => void;
    cancel: () => void;
}
type IInlineValidationError = {
    id: string;
    attribute: string;
    message: string;
};
type IInlineEditedCell = {
    id: string;
    attribute: string;
    value: any;
    oldValue: any;
    row: any;
};
type IInlineEditsInfo = {
    edits: Record<string, Record<string, any>>;
    rows: {
        id: string;
        changes: Record<string, any>;
    }[];
    cells: IInlineEditedCell[];
    canUndo: boolean;
    canRedo: boolean;
};
interface ICellEditParams {
    id: any;
    attribute: string;
    value: any;
    oldValue: any;
    row: any;
}
interface ICellSaveParams extends ICellEditParams {
    changes: Record<string, any>;
}
interface IGridEditRef {
    edits: Record<string, Record<string, any>>;
    getEditedRows: () => {
        id: string;
        changes: Record<string, any>;
    }[];
    getErrors?: () => {
        id: string;
        attribute: string;
        message: string;
    }[];
    isValid?: () => boolean;
    undo?: () => void;
    redo?: () => void;
    canUndo?: boolean;
    canRedo?: boolean;
    clear: () => void;
}
type CellEditorType = 'text' | 'number' | 'amount' | 'date' | 'select' | 'radio' | 'lookup' | 'custom' | 'checkbox' | 'switch' | 'multiselect' | 'textarea' | 'time' | 'autocomplete';
interface ICellEditorRenderParams {
    value: any;
    row: any;
    attribute: string;
    commit: (value: any, label?: string) => void;
    cancel: () => void;
}
interface ICellEditorConfig {
    type: CellEditorType;
    options?: Record<string, any> | {
        value: any;
        label: string;
    }[];
    endPoint?: string;
    idAttribute?: string;
    labelAttribute?: string;
    queryAttribute?: string;
    displayAttribute?: string;
    fetchLimit?: number;
    valueFormat?: string;
    displayPattern?: string;
    serverPattern?: string;
    render?: (params: ICellEditorRenderParams) => any;
    renderDisplay?: (value: any, row: any) => any;
    validation?: FieldOptions;
}
interface IInlineEditEnable {
    editable?: boolean;
    editableColumns?: string[];
    isCellEditable?: (row: any, attribute: string) => boolean;
}
interface IInlineEditEditors {
    editors?: Record<string, ICellEditorConfig>;
    getEditorType?: (attribute: string) => 'text' | 'number';
}
interface IInlineEditSave {
    autoSave?: boolean;
    onCellSave?: (params: ICellSaveParams) => Promise<any>;
    updateRowOnSave?: boolean;
    onCellEdit?: (params: ICellEditParams) => void;
    onSaveSuccess?: (params: ICellSaveParams & {
        response: any;
    }) => void;
    onSaveError?: (params: ICellSaveParams & {
        error: any;
    }) => void;
    onValidityChange?: (errors: IInlineValidationError[]) => void;
    onEditsChange?: (info: IInlineEditsInfo) => void;
    rowEdit?: boolean;
    rowActionsPosition?: 'first' | 'last';
    rowEditIcon?: ReactNode;
    rowSaveIcon?: ReactNode;
    rowCancelIcon?: ReactNode;
    renderRowActions?: (ctx: IRowActionContext) => ReactNode;
    onRowSave?: (row: any, changes: Record<string, any>, id: string) => Promise<any>;
    onRowSaveSuccess?: (row: any, changes: Record<string, any>, response: any) => void;
    onRowSaveError?: (row: any, changes: Record<string, any>, error: any) => void;
}
interface IGridInlineEditProps extends IInlineEditEnable, IInlineEditEditors, IInlineEditSave {
    editRef?: RefObject<IGridEditRef>;
}
interface IGridInlineEditInput extends IInlineEditEnable, IInlineEditEditors {
    idKey: string;
    onCellEdit?: (params: ICellEditParams) => void;
    save?: (params: ICellSaveParams) => Promise<any>;
    updateRowOnSave?: boolean;
    onSaveSuccess?: (params: ICellSaveParams & {
        response: any;
    }) => void;
    onSaveError?: (params: ICellSaveParams & {
        error: any;
    }) => void;
    onValidityChange?: (errors: IInlineValidationError[]) => void;
    onEditsChange?: (info: IInlineEditsInfo) => void;
    rowEdit?: boolean;
    rowActionsPosition?: 'first' | 'last';
    rowEditIcon?: ReactNode;
    rowSaveIcon?: ReactNode;
    rowCancelIcon?: ReactNode;
    renderRowActions?: (ctx: IRowActionContext) => ReactNode;
    rowSave?: (row: any, changes: Record<string, any>, id: string) => Promise<any>;
    onRowSaveSuccess?: (row: any, changes: Record<string, any>, response: any) => void;
    onRowSaveError?: (row: any, changes: Record<string, any>, error: any) => void;
}
declare const getByPath: (obj: any, path: string) => any;
declare const setByPath: (obj: any, path: string, value: any) => void;
declare const useGridInlineEdit: (opts: IGridInlineEditInput) => {
    enabled: boolean;
    getTableOptions: () => {
        meta: {
            updateData: (row: any, attribute: string, value: any) => void;
            getEditedValue: (row: any, attribute: string) => any;
            getEditorType: (attribute: string) => "text" | "number";
            isCellEditable: (row: any, attribute: string) => boolean;
            getCellStatus: (row: any, attribute: string) => "saving" | "error" | undefined;
            getCellError: (row: any, attribute: string) => string | undefined;
            isCellDirty: (row: any, attribute: string) => boolean;
            rowEditEnabled: boolean;
            isRowEditing: (row: any) => boolean;
            getEditor: (attribute: string) => ICellEditorConfig;
            getLookupLabel: (attribute: string, id: any) => string;
            setLookupLabel: (attribute: string, id: any, label: string) => void;
        };
    };
    preProcessColumns: (columnDefs: any[]) => void;
    edits: Record<string, Record<string, any>>;
    errors: Record<string, Record<string, string>>;
    validationErrors: Record<string, Record<string, string>>;
    getErrors: () => {
        id: string;
        attribute: string;
        message: string;
    }[];
    isValid: () => boolean;
    getEditedRows: () => {
        id: string;
        changes: Record<string, any>;
    }[];
    clear: () => void;
    undo: () => void;
    redo: () => void;
    canUndo: boolean;
    canRedo: boolean;
};
export { useGridInlineEdit, getByPath, setByPath };
export type { IGridInlineEditProps, IGridInlineEditInput, IGridEditRef, IInlineEditEnable, IInlineEditEditors, IInlineEditSave, ICellEditParams, ICellSaveParams, ICellEditorConfig, ICellEditorRenderParams, CellEditorType, IInlineValidationError, IInlineEditedCell, IInlineEditsInfo, IRowActionContext };
