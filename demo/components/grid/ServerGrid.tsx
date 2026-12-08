import { ActionIcon, Badge, Button, CloseButton, Group, Loader, Paper, SegmentedControl, SimpleGrid, Stack, Switch, Text, Title } from "@mantine/core";
import { PalmyraStoreFactory } from "@palmyralabs/palmyra-wire";
import { ColumnDefinition, DataGridPluginOptions, PalmyraForm, StoreFactoryContext } from "@palmyralabs/rt-forms";
import { RefObject, useImperativeHandle, useMemo, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { MantineTextField } from "../../../src/main";
import { containsFilter, DataGridDefaultControls, FilterCombiner, FilterEvent, GridX, IDataGridDefaultControlConfig, IFilterGroupController } from "../../../src/palmyra/mantine/grid";
import { LookupConfig } from "../LookupConfig";
import './ServerGrid.css';

const GridLoader = () => (
    <Paper withBorder radius="xl" px="lg" py="sm" shadow="md">
        <Group gap="sm" wrap="nowrap">
            <Loader size="sm" type="dots" color="grape" />
            <Text size="sm" fw={600} c="grape">Fetching data, please wait…</Text>
        </Group>
    </Paper>
);

const FILTER_STRATEGIES: Record<string, FilterCombiner | undefined> = {
    default: undefined,
    filterWins: (g) => ({ ...g.search, ...g.quickSearch, ...g.filter }),
    filterOnly: (g) => ({ ...g.filter }),
    quickOnly: (g) => ({ ...g.quickSearch }),
    searchOnly: (g) => ({ ...g.search })
};

function MyPagination(o: DataGridPluginOptions & { ref?: RefObject<{ refresh: () => void }> }) {
    const q: any = o.queryRef?.current;
    const [, force] = useState(0);
    useImperativeHandle(o.ref, () => ({ refresh: () => force((n) => n + 1) }), [o.ref]);

    if (!q) return null;
    const total = q.getTotalRecords?.() || 0;
    const size = q.getQueryLimit?.()?.limit || 20;
    const page = q.getPageNo?.() || 0;
    const pages = Math.ceil(total / size) || 1;

    if ((o as any).ignoreSinglePage && pages <= 1) return null;

    return (
        <Group justify="flex-end" gap="xs" mt="sm">
            <Text size="xs" c="dimmed">{total ? page * size + 1 : 0}–{Math.min((page + 1) * size, total)} of {total}</Text>
            <ActionIcon variant="default" size="sm" disabled={page <= 0} onClick={() => q.gotoPage(page - 1)} aria-label="Previous page">
                <FiChevronLeft size={14} />
            </ActionIcon>
            <Badge variant="light" size="lg">Page {page + 1} / {pages}</Badge>
            <ActionIcon variant="default" size="sm" disabled={page + 1 >= pages} onClick={() => q.gotoPage(page + 1)} aria-label="Next page">
                <FiChevronRight size={14} />
            </ActionIcon>
        </Group>
    );
}

const columns: ColumnDefinition[] = [
    {
        attribute: 'displayName', label: 'name', type: 'string', sortable: true,
        width: '220px', quickSearch: true, searchable: true,
    },
    {
        attribute: 'loginName', label: 'loginName', type: 'string', searchable: true,
        sortable: true, width: '220px', quickSearch: true,
    },
    { attribute: 'phoneNumber', label: 'Phone Number', type: 'string', searchable: true, sortable: true, width: '200px' },
    { attribute: 'email', label: 'Email', type: 'string', width: '240px' },
    {
        attribute: 'dob', label: 'Date of Birth', type: 'date', searchable: true,
        sortable: true, width: '200px', serverPattern: 'YYYY-MM-DD', displayPattern: 'DD-MM-YYYY',
    },
    {
        attribute: 'userType.userType', label: 'User Type', type: 'serverlookup', searchable: true,
        sortable: true, width: '200px',
        queryOptions: { endPoint: 'api/palmyra/masterdata/userType', labelAttribute: 'userType' },
        lookupOptions: { idAttribute: 'id', labelAttribute: 'userType' }
    },



     {
        attribute: 'loginName', label: 'loginName', type: 'string', searchable: true,
        sortable: true, width: '220px', quickSearch: true,
    },
    { attribute: 'phoneNumber', label: 'Phone Number', type: 'string', searchable: true, sortable: true, width: '200px' },
    { attribute: 'email', label: 'Email', type: 'string', width: '240px' },
    {
        attribute: 'dob', label: 'Date of Birth', type: 'date', searchable: true,
        sortable: true, width: '200px', serverPattern: 'YYYY-MM-DD', displayPattern: 'DD-MM-YYYY',
    },
     {
        attribute: 'loginName', label: 'loginName', type: 'string', searchable: true,
        sortable: true, width: '220px', quickSearch: true,
    },
    { attribute: 'phoneNumber', label: 'Phone Number', type: 'string', searchable: true, sortable: true, width: '200px' },
    { attribute: 'email', label: 'Email', type: 'string', width: '240px' },
    {
        attribute: 'dob', label: 'Date of Birth', type: 'date', searchable: true,
        sortable: true, width: '200px', serverPattern: 'YYYY-MM-DD', displayPattern: 'DD-MM-YYYY',
    },
     {
        attribute: 'loginName', label: 'loginName', type: 'string', searchable: true,
        sortable: true, width: '220px', quickSearch: true,
    },
    { attribute: 'phoneNumber', label: 'Phone Number', type: 'string', searchable: true, sortable: true, width: '200px' },
    { attribute: 'email', label: 'Email', type: 'string', width: '240px' },
    {
        attribute: 'dob', label: 'Date of Birth', type: 'date', searchable: true,
        sortable: true, width: '200px', serverPattern: 'YYYY-MM-DD', displayPattern: 'DD-MM-YYYY',
    },
]

const GRID_ENDPOINTS = ['api/palmyra/userManagement', 'api/palmyra/masterdata/project',
    'api/palmyra/batch/monitor/grid/active',
    'api/palmyra/masterdata/department', 'api/dev/jobs/35d0754a-f4b1-48be-b08a-801c724c666b'];

const ServerGrid = () => {
    const [baseUrl, setBaseUrl] = useState('/');
    const [endPoint, setEndPoint] = useState('api/palmyra/userManagement');
    const storeFactory = useMemo(() => new PalmyraStoreFactory({ baseUrl }), [baseUrl]);

    const [filter, setFilter] = useState<any>({});
    const [selected, setSelected] = useState<any[]>([]);
    const [viewRow, setViewRow] = useState<any>(null);
    const [groupBy, setGroupBy] = useState<string>('');
    const [pinRows, setPinRows] = useState(false);
    const [topIds, setTopIds] = useState<string[]>([]);
    const [strategyKey, setStrategyKey] = useState<string>('default');
    const [resetKey, setResetKey] = useState<number>(0);
    const [loginNameKey, setLoginNameKey] = useState<number>(0);
    const [events, setEvents] = useState<FilterEvent[]>([]);
    const filterCtrlRef = useRef<IFilterGroupController | null>(null);
    const coordinating = useRef<boolean>(false);
    const expandRef = useRef<any>(null);

    const clearSearchField = () => {
        setFilter({});
        setLoginNameKey((k) => k + 1);
    };

    const coordinateFilters = (e: FilterEvent) => {
        if (coordinating.current) return;
        const c = filterCtrlRef.current;
        if (!c) return;
        coordinating.current = true;
        console.log('oooo filter:', e.action, e.group, e.value, e.action === 'apply' && e.group === 'filter')
        try {
            const hasValue = Object.keys(e.value || {}).length > 0;
            if (e.action === 'change' && e.group === 'quickSearch' && hasValue) {
                c.reset('filter', 'loginName');
                clearSearchField();
            }
            // else if ((e.action === 'apply' || e.action === 'add') && e.group === 'filter') {
            //     c.reset('quickSearch');
            //     // clearSearchField();
            //     setFilter({})
            //      console.log('apply pppp', );
            // }
            else if (e.action === 'change' && e.group === 'search' && hasValue) {
                c.reset('quickSearch');
                c.reset('filter', 'loginName');
            }
            else if (e.action === 'reset' && e.group === 'filter') {
                c.reset('quickSearch');
                clearSearchField();
            } else if ((e.action === 'apply' || e.action === 'add') && e.group === 'filter') {
                c.reset('quickSearch');
                c.reset('search');     // clears the search group NOW → refetch without loginName
                clearSearchField();    // clears the Login Name textbox (setFilter({}) + remount)
            }
        }
        finally {
            coordinating.current = false;
        }
    };

    const ViewField = ({ label, value }: { label: string, value: any }) => (
        <Stack gap={2}>
            <Text size="xs" c="dimmed">{label}</Text>
            <Text size="sm" fw={500}>{value != null && value !== '' ? String(value) : '—'}</Text>
        </Stack>
    );

    const handleFilterChange = (attribute: string, _type?: string) => (e: any) => {
        const v = e?.target?.value ?? e;
        setFilter((prev: any) => ({ ...prev, [attribute]: v }));
    };

    const FilterField: any = <>
        <PalmyraForm key={'loginname-' + loginNameKey}>
            <MantineTextField attribute="loginName" placeholder="Login Name"
                label="" validRule={"string"} onChange={handleFilterChange('loginName', 'string')} />

        </PalmyraForm>
    </>

    const gridFilter = Object.fromEntries(
        Object.entries(filter)
            .filter(([, v]) => v)
            .map(([k, v]) => [k, containsFilter(v as string)])
    );

    const getOptions = (): IDataGridDefaultControlConfig => {
        return {
            export: { disabled: false }, filterField: FilterField,
            onFilter: (filter) => {
                // console.log('onFilter', filter);
                //  clearSearchField();
            },
            onReset: () => {
                console.log('onReset');
            },
            filter: {
                helper: { visible: true }, buttonPosition: 'top',
                indicator: { color: 'green' ,showCount:true},
                // onKeyDown: { onApplyFilter: 'Enter', onReset: 'Ctrl + x',disabled:true }
            },
            quickSearch: { placeholder: 'Search name, email…' ,visible:true},
        }
    }

    // console.log(events,'events')
    return <>
        <StoreFactoryContext.Provider value={storeFactory}>
            <LookupConfig baseUrl={baseUrl} endPoint={endPoint} endPoints={GRID_ENDPOINTS}
                onBaseUrl={setBaseUrl} onEndPoint={setEndPoint} />
            {viewRow && (
                <Paper withBorder radius="md" p="md" mb="md" bg="var(--mantine-color-indigo-light)">
                    <Group justify="space-between" mb="sm">
                        <Title order={5}>User details — {viewRow.displayName}</Title>
                        <CloseButton onClick={() => setViewRow(null)} aria-label="Close view" />
                    </Group>
                    <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="lg">
                        <ViewField label="Name" value={viewRow.displayName} />
                        <ViewField label="Login name" value={viewRow.loginName} />
                        <ViewField label="Email" value={viewRow.email} />
                        <ViewField label="Phone number" value={viewRow.phoneNumber} />
                        <ViewField label="Date of birth" value={viewRow.dob} />
                        <ViewField label="User type" value={viewRow.userType?.userType} />
                    </SimpleGrid>
                </Paper>
            )}
            <Group justify="space-between" mb="md">
                <Group gap="xs">
                    <Text size="xs" c="dimmed">Filter strategy</Text>
                    <SegmentedControl size="xs" value={strategyKey} onChange={(v) => setStrategyKey(v as string)}
                        data={[
                            { label: 'Default (combine)', value: 'default' },
                            { label: 'Filter wins', value: 'filterWins' },
                            { label: 'Filter only', value: 'filterOnly' },
                            { label: 'Quick only', value: 'quickOnly' },
                            { label: 'Search only', value: 'searchOnly' }
                        ]} />
                    <Switch size="sm" label="Pin rows" checked={pinRows} onChange={(e) => setPinRows(e.currentTarget.checked)} />
                    <Text size="xs" c="dimmed">Group by</Text>
                    <SegmentedControl size="xs" value={groupBy} onChange={(v) => setGroupBy(v)}
                        data={[{ label: 'None', value: '' }, { label: 'User Type', value: 'userType.userType' }, { label: 'Login', value: 'loginName' }]} />
                    <Button size="xs" variant="default" onClick={() => expandRef.current?.expandAll()}>Expand all</Button>
                    <Button size="xs" variant="default" onClick={() => expandRef.current?.collapseAll()}>Collapse all</Button>
                    <Badge size="lg" variant="light" color={selected.length ? 'indigo' : 'gray'}>
                        {selected.length} selected
                    </Badge>
                </Group>
            </Group>
            <Paper withBorder radius="md" p="sm" mb="md">
                <Group justify="space-between" mb="xs">
                    <Text size="sm" fw={600}>Filter events (newest first)</Text>
                    <Group gap="xs">
                        <Button size="xs" variant="light" color="teal"
                            onClick={() => filterCtrlRef.current?.addFilter('quickSearch', { displayName: 'g*' })}>
                            Add filter
                        </Button>
                        <Button size="xs" variant="subtle" onClick={() => setEvents([])}>Clear log</Button>
                    </Group>
                </Group>
                {events.length === 0
                    ? <Text size="xs" c="dimmed">Type in Quick Search, or use the Filter dropdown, to see flags here.</Text>
                    : <Stack gap={4}>
                        {events.map((e, i) => (
                            <Group key={i} gap="xs">
                                <Badge size="sm" variant="light"
                                    color={e.action === 'reset' ? 'red' : e.action === 'apply' ? 'grape' : e.action === 'add' ? 'teal' : 'blue'}>
                                    {e.action}
                                </Badge>
                                <Text size="xs" fw={500}>{String(e.group)}</Text>
                                <Text size="xs" c="dimmed">{JSON.stringify(e.value)}</Text>
                            </Group>
                        ))}
                    </Stack>}
            </Paper>
            <GridX key={baseUrl + '|' + endPoint + '|' + resetKey} columns={columns} endPoint={endPoint} lsKey="uniqueKey"
                filter={gridFilter}
                filterControllerRef={filterCtrlRef}
                onFilterEvent={(e) => {
                    setEvents((prev) => [e, ...prev].slice(0, 6));
                    coordinateFilters(e);
                }}
                
                selectable="multi" idProperty="id"
                defaultSelectBy={{ attribute: 'loginName', values: ['satish', 'adarsh'] }}
                // isRowSelectable={(row: any) => selected.includes(row.id)}
                // onSelectionChange={(rows) => setSelected(rows)}
                onRowClick={(row: any) => setViewRow(row)}
                // expandable={!groupBy} 
                accordion expandRef={expandRef}
                renderDetail={(row) => (
                    <Group gap="xl">
                        <Text size="sm"><b>Email:</b> {row.email || '—'}</Text>
                        <Text size="sm"><b>Login:</b> {row.loginName}</Text>
                        <Text size="sm"><b>User Type:</b> {row.userType?.userType || '—'}</Text>
                    </Group>
                )}
                groupBy={groupBy || undefined} groupCollapsible={false}
                stickyHeader={true} maxHeight="calc(82vh - 230px)"
                rowPinning={pinRows ? { bottom: topIds } : undefined}
                onDataChange={(d: any[]) => { const ids = (d || []).slice(0, 2).map((r: any) => String(r.id)); setTopIds((prev) => prev.join() === ids.join() ? prev : ids); }}
                // aggregations={{ phoneNumber: 'min' }} summaryLabel="Total"
                pagination={{ ignoreSinglePage: false }}
                getPluginOptions={getOptions}
                DataGridControls={DataGridDefaultControls}
                // DataGridPagination={MyPagination}
                // paginationPosition="top" 
                paginationOptions={{ pageSizePosition: 'right',
                     keyboardNavigation: true, responsive: true, showGoTo: true, 
                     onPageChange(page) {
                         console.log(page,'page')
                     },
                     disableOnLoading: true, variant: 'secondary',jumpInterval:15}}
                loadingOverlay
                loader={<GridLoader />}
                pageSize={[20, 30, 1000]}
            //                transformResult={(d) => {
            //     const result = (d?.result ?? []).map(
            //         ({ loginName, ...item }: any) => item
            //     );

            //     console.log('Transformed result:', result);

            //     return {
            //         result,
            //         total: d?.total ?? result.length,
            //     };
            // }}

            // transformResult={(d) => {
            //     const result = (d?.result ?? []).filter(
            //         (item: any) => item.active === 0
            //     );

            //     return {
            //         result,
            //         total: result.length,
            //     };
            // }}

            // transformResult={(d) => {
            //     const result = (d?.result ?? []).filter(
            //         (item: any) =>
            //             !['admin@gmail.com', 'satish', 'adarsh'].includes(item.loginName)
            //     );

            //     return {
            //         result,
            //         total: d?.total ?? result.length,
            //     };
            // }}
            />
        </StoreFactoryContext.Provider>
    </>
}

export { ServerGrid };

