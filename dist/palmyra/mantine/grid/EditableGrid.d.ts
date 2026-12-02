import { ReactNode, RefObject } from 'react';
import { GridXProps } from './GridX';
import { IGridEditRef, IInlineValidationError } from './base/useGridInlineEdit';
type EditRow = {
    id: string;
    changes: Record<string, any>;
};
type EditedCell = {
    id: string;
    attribute: string;
    value: any;
    oldValue: any;
    row: any;
};
type EditedRowGroup = {
    id: string;
    row: any;
    cells: EditedCell[];
};
interface IEditableGridRef {
    save: () => Promise<any>;
    discard: () => void;
    undo: () => void;
    redo: () => void;
    canUndo: () => boolean;
    canRedo: () => boolean;
    getEditedRows: () => EditRow[];
    getEditedCells: () => EditedCell[];
    getEditedGroups: () => EditedRowGroup[];
    isDirty: () => boolean;
    isValid: () => boolean;
    getErrors: () => IInlineValidationError[];
    dirtyCount: () => number;
    refresh: () => void;
}
interface EditableGridProps extends Omit<GridXProps<any>, 'editable'> {
    mode?: 'cell' | 'batch';
    showEditToolbar?: boolean;
    editToolbarPosition?: 'top' | 'bottom';
    saveAllLabel?: string;
    discardLabel?: string;
    dirtyLabel?: (count: number) => ReactNode;
    dirtyList?: boolean;
    showUndoRedo?: boolean;
    renderDirtyItem?: (cell: EditedCell) => ReactNode;
    getRowLabel?: (row: any, id: string) => ReactNode;
    onBatchSave?: (rows: EditRow[]) => Promise<any>;
    onDirtyChange?: (rows: EditRow[], cells: EditedCell[]) => void;
    onValidityChange?: (errors: IInlineValidationError[]) => void;
    onHistoryChange?: (h: {
        canUndo: boolean;
        canRedo: boolean;
    }) => void;
    editRef?: RefObject<IGridEditRef>;
    editGridRef?: RefObject<IEditableGridRef>;
}
declare function EditableGrid(props: EditableGridProps): import('react').JSX.Element;
export { EditableGrid };
export type { EditableGridProps, EditRow, EditedCell, EditedRowGroup, IEditableGridRef };
