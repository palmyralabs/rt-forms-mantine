import { ActionIcon, Badge, Button, Group, Indicator, Popover, ScrollArea, Stack, Table, Text, Tooltip } from '@mantine/core';
import { ReactNode, RefObject, useCallback, useRef, useState } from 'react';
import { FiAlertCircle, FiCornerUpLeft, FiCornerUpRight, FiEdit, FiRotateCcw, FiSave } from 'react-icons/fi';
import { EditedCell, EditedRowGroup, IEditableGridRef } from './EditableGrid';
import { IInlineValidationError } from './base/useGridInlineEdit';
import './EditableGrid.css';

type EditRow = { id: string; changes: Record<string, any> };

interface IEditGridController {
    gridRef: RefObject<IEditableGridRef>;
    gridProps: {
        editGridRef: RefObject<IEditableGridRef>;
        onDirtyChange: (rows: EditRow[], cells: EditedCell[]) => void;
        onHistoryChange: (h: { canUndo: boolean; canRedo: boolean }) => void;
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

const fmtVal = (v: any): string =>
    v == null || v === '' ? '—' : typeof v === 'object' ? JSON.stringify(v) : String(v);

function useEditGridController(): IEditGridController {
    const gridRef = useRef<IEditableGridRef>(null);
    const [info, setInfo] = useState<{ count: number; cells: EditedCell[]; groups: EditedRowGroup[] }>({ count: 0, cells: [], groups: [] });
    const [hist, setHist] = useState({ canUndo: false, canRedo: false });
    const [errors, setErrors] = useState<IInlineValidationError[]>([]);
    const [saving, setSaving] = useState(false);

    const onDirtyChange = useCallback((rows: EditRow[], cells: EditedCell[]) => {
        const count = rows.reduce((n, r) => n + Object.keys(r.changes).length, 0);
        const groups: EditedRowGroup[] = Object.values(cells.reduce((acc: Record<string, EditedRowGroup>, c) => {
            (acc[c.id] = acc[c.id] || { id: c.id, row: c.row, cells: [] }).cells.push(c);
            return acc;
        }, {}));
        setInfo({ count, cells, groups });
    }, []);
    const onHistoryChange = useCallback((h: { canUndo: boolean; canRedo: boolean }) => setHist(h), []);
    const onValidityChange = useCallback((errs: IInlineValidationError[]) => setErrors(errs), []);

    const save = useCallback(() => {
        setSaving(true);
        return Promise.resolve(gridRef.current?.save()).finally(() => setSaving(false));
    }, []);
    const discard = useCallback(() => { gridRef.current?.discard(); }, []);
    const undo = useCallback(() => { gridRef.current?.undo(); }, []);
    const redo = useCallback(() => { gridRef.current?.redo(); }, []);

    return {
        gridRef,
        gridProps: { editGridRef: gridRef, onDirtyChange, onHistoryChange, onValidityChange },
        dirtyCount: info.count, cells: info.cells, groups: info.groups,
        canUndo: hist.canUndo, canRedo: hist.canRedo, errors, saving,
        save, discard, undo, redo
    };
}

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

function EditGridToolbar(props: EditGridToolbarProps) {
    const c = props.controller;
    const showUndoRedo = props.showUndoRedo ?? true;
    const dirtyList = props.dirtyList ?? true;
    const invalid = c.errors.length;
    const dirty = c.dirtyCount;

    const dirtyPanel = (
        <ScrollArea.Autosize mah={300}>
            <Table withTableBorder withColumnBorders stickyHeader verticalSpacing={4} horizontalSpacing={8}
                className="py-editgrid-dirty-table">
                <Table.Thead>
                    <Table.Tr>
                        <Table.Th>Row</Table.Th>
                        <Table.Th>Field</Table.Th>
                        <Table.Th>Old</Table.Th>
                        <Table.Th>New</Table.Th>
                    </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                    {c.groups.flatMap((g) => g.cells.map((cell, idx) => (
                        <Table.Tr key={g.id + '::' + cell.attribute}>
                            {idx === 0 && (
                                <Table.Td rowSpan={g.cells.length} className="py-editgrid-dirty-rowcell">
                                    <Text size="xs" fw={600}>{props.getRowLabel ? props.getRowLabel(g.row, g.id) : '#' + g.id}</Text>
                                </Table.Td>
                            )}
                            {props.renderDirtyItem
                                ? <Table.Td colSpan={3}>{props.renderDirtyItem(cell)}</Table.Td>
                                : (<>
                                    <Table.Td><Text size="xs" fw={500}>{cell.attribute}</Text></Table.Td>
                                    <Table.Td><Text size="xs" c="dimmed" td="line-through">{fmtVal(cell.oldValue)}</Text></Table.Td>
                                    <Table.Td><Text size="xs" fw={600}>{fmtVal(cell.value)}</Text></Table.Td>
                                </>)}
                        </Table.Tr>
                    )))}
                </Table.Tbody>
            </Table>
        </ScrollArea.Autosize>
    );

    const countBadge = (
        <Badge variant={dirty ? 'light' : 'outline'} color={dirty ? 'orange' : 'gray'} size="lg">
            {dirty ? `${dirty} unsaved ${dirty === 1 ? 'change' : 'changes'}` : 'No changes'}
        </Badge>
    );

    const actions = (
        <Group gap="xs" wrap="nowrap" className={'py-editgrid-toolbar' + (props.className ? ' ' + props.className : '')}>
            {showUndoRedo && (
                <Group gap={2} wrap="nowrap">
                    <Tooltip label="Undo" withArrow>
                        <ActionIcon variant="default" size="sm" aria-label="Undo"
                            disabled={!c.canUndo || c.saving} onClick={c.undo}><FiCornerUpLeft size={14} /></ActionIcon>
                    </Tooltip>
                    <Tooltip label="Redo" withArrow>
                        <ActionIcon variant="default" size="sm" aria-label="Redo"
                            disabled={!c.canRedo || c.saving} onClick={c.redo}><FiCornerUpRight size={14} /></ActionIcon>
                    </Tooltip>
                </Group>
            )}
            {invalid > 0 && (
                <Badge color="red" variant="light" size="lg" leftSection={<FiAlertCircle size={13} />}>{invalid} invalid</Badge>
            )}
            {countBadge}
            <Button size="xs" variant="default" leftSection={<FiRotateCcw size={14} />}
                disabled={!dirty || c.saving} onClick={c.discard}>{props.discardLabel || 'Discard'}</Button>
            <Button size="xs" leftSection={<FiSave size={14} />} loading={c.saving}
                disabled={!dirty || invalid > 0} onClick={() => { c.save().catch(() => { }); }}>{props.saveLabel || 'Save changes'}</Button>
        </Group>
    );

    if (!props.compact) {
        return dirtyList && dirty > 0 ? (
            <Stack gap={6}>
                {actions}
                <Popover width={420} position="bottom-start" withArrow shadow="md" withinPortal>
                    <Popover.Target>
                        <Button size="compact-xs" variant="subtle">View {dirty} change{dirty === 1 ? '' : 's'}</Button>
                    </Popover.Target>
                    <Popover.Dropdown p={6}>{dirtyPanel}</Popover.Dropdown>
                </Popover>
            </Stack>
        ) : actions;
    }

    return (
        <Popover width={420} position="bottom-end" withArrow shadow="md" withinPortal>
            <Popover.Target>
                <Indicator label={dirty || undefined} size={16} disabled={!dirty}
                    color={invalid ? 'red' : 'orange'} offset={4}>
                    <ActionIcon variant={dirty ? 'light' : 'default'}
                        color={invalid ? 'red' : (dirty ? 'orange' : 'gray')} size="lg" aria-label="Edits">
                        {props.icon || <FiEdit size={18} />}
                    </ActionIcon>
                </Indicator>
            </Popover.Target>
            <Popover.Dropdown p="xs">
                <Stack gap="sm">
                    {actions}
                    {dirtyList && dirty > 0 && dirtyPanel}
                </Stack>
            </Popover.Dropdown>
        </Popover>
    );
}

export { EditGridToolbar, useEditGridController };
export type { EditGridToolbarProps, IEditGridController };
