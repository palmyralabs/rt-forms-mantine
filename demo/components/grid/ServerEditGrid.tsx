import { ColumnDefinition, StoreFactoryContext } from "@palmyralabs/rt-forms";
import { PalmyraStoreFactory } from "@palmyralabs/palmyra-wire";
import { useMemo, useState } from "react";
import { Button, Group, SegmentedControl, Switch, Text, TextInput } from "@mantine/core";
import { FiEdit2 } from "react-icons/fi";
import { EditGridToolbar, ICellEditorConfig, PalmyraEditGrid, setByPath, useEditGridController } from "../../../src/palmyra/mantine/grid";
import { LookupConfig } from "../LookupConfig";

const columns: ColumnDefinition[] = [
    { attribute: 'displayName', label: 'Name', type: 'string', searchable: true, sortable: true },
    { attribute: 'loginName', label: 'Login', type: 'string', sortable: true },
    { attribute: 'phoneNumber', label: 'Phone Number', type: 'string' },
    { attribute: 'dob', label: 'Date of Birth', type: 'date' },
    { attribute: 'userType.userType', label: 'User Type', type: 'string' }
];

const GRID_ENDPOINTS = ['api/palmyra/userManagement', 'api/palmyra/masterdata/project', 'api/palmyra/masterdata/department'];

const editors: Record<string, ICellEditorConfig> = {
    displayName: {
        type: 'custom' as const,
        validation: { required: true, length: { min: 3 }, missingMessage: 'Name is required', invalidMessage: 'Min 3 characters' },
        render: ({ value, commit, cancel }: any) => (
            <TextInput size="xs" variant="unstyled" autoFocus
                defaultValue={value ?? ''} leftSection={<span>✎</span>}
                onBlur={(e) => commit(e.currentTarget.value)}
                onKeyDown={(e) => {
                    if (e.key === 'Enter') commit((e.target as HTMLInputElement).value);
                    else if (e.key === 'Escape') cancel();
                }} />
        )
    },
    phoneNumber: {
        type: 'number' as const,
        validation: { required: true, regExp: { regex: /^\d{10}$/, errorMessage: 'Enter a 10-digit number' } }
    },
    dob: { type: 'date' as const },
    'userType.userType': {
        type: 'lookup' as const, endPoint: 'api/palmyra/masterdata/userType',
        idAttribute: 'id', labelAttribute: 'userType'
    },
    loginName: {
        type: 'select' as const,
        options: { 'admin@gmail.com': 'Admin', 'satish': 'Satish', 'adarsh': 'Adarsh' }
    }
};

const ServerEditGrid = () => {
    const [baseUrl, setBaseUrl] = useState('/');
    const [endPoint, setEndPoint] = useState('api/palmyra/userManagement');
    const storeFactory = useMemo(() => new PalmyraStoreFactory({ baseUrl }), [baseUrl]);
    const endPointObj = useMemo(() => ({ query: endPoint, get: endPoint, post: endPoint, put: endPoint + '/{id}', delete: endPoint + '/{id}' }), [endPoint]);
    const formStore: any = useMemo(() => (storeFactory as any).getFormStore({}, endPointObj, 'id'), [storeFactory, endPointObj]);

    const putRow = (id: any, changes: Record<string, any>) => {
        const payload: any = { id };
        Object.keys(changes).forEach((k) => setByPath(payload, k, changes[k]));
        console.log('PUT', id, payload);
        return formStore.put(payload, { endPointVars: { id } });
    };

    const [mode, setMode] = useState<'batch' | 'cell'>('batch');
    const [rowEdit, setRowEdit] = useState(false);

    const editCtrl = useEditGridController();

    return (
        <StoreFactoryContext.Provider value={storeFactory}>
            <LookupConfig baseUrl={baseUrl} endPoint={endPoint} endPoints={GRID_ENDPOINTS}
                onBaseUrl={setBaseUrl} onEndPoint={setEndPoint} />
            <Group justify="space-between" mb="sm">
                <Group gap="xs">
                    <Text size="sm">Save mode</Text>
                    <SegmentedControl size="xs" value={mode} onChange={(v) => setMode(v as any)}
                        data={[{ label: 'Batch (Save all)', value: 'batch' }, { label: 'Cell (auto-save)', value: 'cell' }]} />
                    <Switch size="sm" label="Full-row edit" checked={rowEdit}
                        onChange={(e) => setRowEdit(e.currentTarget.checked)} />
                </Group>
                <EditGridToolbar controller={editCtrl}  compact
                    getRowLabel={(row, id) => row?.displayName || '#' + id} />
            </Group>

            <PalmyraEditGrid
                {...editCtrl.gridProps}
                key={baseUrl + ':' + endPoint + ':' + mode + ':' + rowEdit}
                columns={columns}
                endPoint={endPointObj}
                lsKey="editGridKey"
                mode={mode} showEditToolbar={false}
                rowEdit={rowEdit}
                renderRowActions={({ editing, saving, edit, save, cancel }) => editing
                    ? (
                        <Group gap={4} wrap="nowrap">
                            <Button size="compact-xs" color="teal" loading={saving} onClick={save}>Save</Button>
                            <Button size="compact-xs" variant="default" onClick={cancel}>Cancel</Button>
                        </Group>
                    ) : (
                        <Button size="compact-xs" variant="light" leftSection={<FiEdit2 size={12} />} onClick={edit}>Edit</Button>
                    )}
                onRowSave={(_row, changes, id) => putRow(id, changes)}
                onRowSaveSuccess={(_row, changes) => console.log('row saved', changes)}
                editors={editors} showUndoRedo={false}
                editableColumns={['displayName', 'phoneNumber', 'dob', 'userType.userType']}
                onBatchSave={(rows) => {
                    console.log('batch save', rows);
                    return Promise.all(rows.map((r) => putRow(r.id, r.changes)));
                }}
                onCellSave={(p) => putRow(p.id, p.changes).then(() => p)}
                onSaveSuccess={(p) => console.log('saved', p.attribute, '=', p.value)}
                onSaveError={(p) => console.log('save error', p.error?.message)}
                quickSearch="code"
                pagination={{ ignoreSinglePage: false }}
                paginationPosition="top"
                paginationOptions={{ pageSizePosition: 'right', responsive: true, showGoTo: true, variant: 'secondary' }}
                pageSize={[20, 30, 50]} />
        </StoreFactoryContext.Provider>
    );
};

export { ServerEditGrid };
