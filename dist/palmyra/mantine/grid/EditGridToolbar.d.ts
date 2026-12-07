import { ReactNode, RefObject } from 'react';
import { EditedCell, EditedRowGroup, IEditableGridRef } from './EditableGrid';
import { IInlineValidationError } from './base/useGridInlineEdit';
type EditRow = {
    id: string;
    changes: Record<string, any>;
};
interface IEditGridController {
    gridRef: RefObject<IEditableGridRef>;
    gridProps: {
        editGridRef: RefObject<IEditableGridRef>;
        onDirtyChange: (rows: EditRow[], cells: EditedCell[]) => void;
        onHistoryChange: (h: {
            canUndo: boolean;
            canRedo: boolean;
        }) => void;
        onValidityChange: (errors: IInlineValidationError[]) => void;
    };
    dirtyCount: number;
    cells: EditedCell[];
    groups: EditedRowGroup[];
    canUndo: boolean;
    canRedo: boolean;
    errors: IInlineValidationError[];
    saving: boolean;
    save: () => Promise<any>;
    discard: () => void;
    undo: () => void;
    redo: () => void;
}
declare function useEditGridController(): IEditGridController;
interface EditGridToolbarProps {
    controller: IEditGridController;
    compact?: boolean;
    dirtyList?: boolean;
    showUndoRedo?: boolean;
    saveLabel?: string;
    discardLabel?: string;
    getRowLabel?: (row: any, id: string) => ReactNode;
    renderDirtyItem?: (cell: EditedCell) => ReactNode;
    icon?: ReactNode;
    className?: string;
}
declare function EditGridToolbar(props: EditGridToolbarProps): import('react').JSX.Element;
export { EditGridToolbar, useEditGridController };
export type { EditGridToolbarProps, IEditGridController };
