import { DataGridPluginOptions, GridXOptions, IPageQueryable } from "@palmyralabs/rt-forms";
import type { TableOptions } from "@tanstack/react-table";
import { JSX, ReactNode, RefObject, useEffect, useMemo, useRef, useState } from "react";
import { TbFilterShare } from "react-icons/tb";
import { renderTitle } from "../widget";
import { DropdownButton } from "../widget/DropdownButton";
import { ApiDataTable } from "./base/ApiDataTable";
import './DataGrid.css';
import { FilterForm } from "./plugins/filter/FilterForm";
import { SelectablePagination } from "./plugins/pagination/SelectablePagination";
import { IPagination } from "./plugins/pagination/types";
import { DensityMode } from "./controls/types";
import { buildFetchFailureStoreOptions } from "./util/buildFetchFailureHook";
import { useFilterGroups, FilterCombiner, FilterEvent, IFilterGroupController } from "./base/useFilterGroups";
import { IGridInlineEditProps } from "./base/useGridInlineEdit";
import { IGridExpansionProps } from "./base/useGridExpansion";

type GridXExtraProps =
    & { onFetchFailure?: (error: any) => void }
    & { filter?: any }
    & { filterStrategy?: FilterCombiner }
    & { onFilterEvent?: (event: FilterEvent) => void }
    & { filterControllerRef?: RefObject<IFilterGroupController | null> }
    & {
        selectable?: 'single' | 'multi' | boolean,
        idProperty?: string,
        checkboxPosition?: 'first' | 'last',
        selectAllPages?: boolean,
        maxSelected?: number,
        defaultSelectedIds?: (string | number)[],
        defaultSelected?: (row: any) => boolean,
        defaultSelectBy?: { attribute: string, values: any[] },
        isRowSelectable?: (row: any) => boolean,
        onSelectionChange?: (rows: any[]) => void,
        selectionRef?: RefObject<{
            selectedRows: any[],
            selectedIds: string[],
            clear: () => void,
            selectIds: (ids: (string | number)[]) => void,
            selectAllPages: () => Promise<void>
        }>,
        paginationPosition?: 'top' | 'bottom' | 'both',
        loadingOverlay?: boolean,
        loader?: ReactNode,
        loadingText?: string,
        paginationOptions?: {
            variant?: 'default' | 'secondary',
            mode?: 'pages' | 'loadMore',
            loadMoreLabel?: string,
            endLabel?: string,
            compact?: boolean,
            responsive?: boolean,
            pageSizePosition?: 'left' | 'right',
            keyboardNavigation?: boolean,
            showGoTo?: boolean,
            disableOnLoading?: boolean,
            showRange?: boolean,
            showPageSize?: boolean,
            align?: 'left' | 'center' | 'right' | 'apart',
            size?: string,
            radius?: string,
            withEdges?: boolean,
            withControls?: boolean,
            siblings?: number,
            boundaries?: number,
            jumpInterval?: number,
            beforePageChange?: (page: number) => boolean,
            onPageChange?: (page: number) => void
        },
        aggregations?: Record<string, 'sum' | 'avg' | 'count' | 'min' | 'max' | ((rows: any[], attribute: string) => any)>,
        summaryLabel?: string,
        groupBy?: string,
        groupCollapsible?: boolean,
        defaultCollapsedGroups?: string[],
        transformResult?: (data: any) => { result: any[], total?: number },
        transformRequest?: (config: any) => any,
        columnPinning?: { left?: string[], right?: string[] },
        rowPinning?: { top?: string[], bottom?: string[] },
        stickyHeader?: boolean,
        maxHeight?: number | string,
        quickSearch?: string | boolean,
        tableOptions?: Partial<TableOptions<any>>,
        persist?: { mode?: 'localStorage' | 'sessionStorage' | 'urlParams' | 'none', key?: string }
    }
    & IGridInlineEditProps
    & IGridExpansionProps;

type GridXProps<ControlPropsType> =
    Omit<GridXOptions<ControlPropsType>, 'quickSearch'>
    & { ref?: RefObject<IPageQueryable> }
    & GridXExtraProps;

function GridX<ControlPropsType>(props: GridXProps<ControlPropsType>) {
    const internalRef = useRef<IPageQueryable>(null);
    const queryRef = props.ref ?? internalRef;
    const filterController = useFilterGroups(queryRef, props.filterStrategy);
    if (props.filterControllerRef) props.filterControllerRef.current = filterController;

    const filterKey = useMemo(() => {
        try { return JSON.stringify(props.filter); } catch (e) { return String(props.filter); }
    }, [props.filter]);
    const firstFilter = useRef(true);
    useEffect(() => {
        if (firstFilter.current) {
            firstFilter.current = false;
            filterController.seedGroup('search', props.filter || {});
            return;
        }
        filterController.setGroup('search', props.filter || {});
    }, [filterKey]);

    const firstStrategy = useRef(true);
    useEffect(() => {
        if (firstStrategy.current) { firstStrategy.current = false; return; }
        filterController.apply();
    }, [props.filterStrategy]);

    const onFilterEventRef = useRef(props.onFilterEvent);
    onFilterEventRef.current = props.onFilterEvent;
    useEffect(() => {
        return filterController.subscribe((event) => { onFilterEventRef.current?.(event); });
    }, [filterController]);

    const paginationRef = useRef<IPagination>(null);
    const paginationTopRef = useRef<IPagination>(null);
    const tableRef = useRef<any>(null);
    const topic: string = props.topic || useMemo(() => 'id' + Math.random(), []);

    const onDataChange = (newData: any[], oldData?: any[]) => {

        [paginationRef, paginationTopRef].forEach((ref) => {
            if (ref.current && ref.current.refresh) {
                try {
                    ref.current.refresh();
                } catch (error) {
                    console.error(error);
                }
            }
        });

        if (props.onDataChange) {
            try {
                props.onDataChange(newData, oldData)
            } catch (error) {
                console.error(error);
            }
        }
    }

    const ignoreSinglePage = props.pagination?.ignoreSinglePage;

    const densityDefault: DensityMode = props.getPluginOptions?.()?.density?.default || 'standard';
    const [density, setDensity] = useState<DensityMode>(densityDefault);

    const pluginOptions: DataGridPluginOptions = {
        ...props.DataGridControlProps, queryRef, columns: props.columns, getPluginOptions: props.getPluginOptions,
        pageSize: props.pageSize, quickSearch: props.quickSearch as any, topic, ignoreSinglePage
    };
    (pluginOptions as any).tableRef = tableRef;
    (pluginOptions as any).paginationOptions = props.paginationOptions;
    (pluginOptions as any).filterController = filterController;
    (pluginOptions as any).density = density;
    (pluginOptions as any).setDensity = setDensity;

    const Controls: (props: any) => JSX.Element = props.DataGridControls ||
        ((o: DataGridPluginOptions) => <><DropdownButton title="Filter" PrefixAdornment={<TbFilterShare />}>
            <FilterForm {...o} />
        </DropdownButton></>)
    const Pagination: (props: DataGridPluginOptions & { ref?: RefObject<IPagination> }) => JSX.Element =
        (props.DataGridPagination || SelectablePagination) as any;

    const storeOptions = useMemo(
        () => buildFetchFailureStoreOptions(props.onFetchFailure, (props as any).storeOptions),
        [props.onFetchFailure, (props as any).storeOptions]
    );

    const pagMode = props.paginationOptions?.mode || 'pages';
    const accumulateMode = pagMode === 'loadMore';
    const paginationPosition = props.paginationPosition || 'bottom';
    const showTop = !accumulateMode && (paginationPosition === 'top' || paginationPosition === 'both');
    const showBottom = !accumulateMode && (paginationPosition === 'bottom' || paginationPosition === 'both');

    return <>
        <div className='py-datagrid-header'>
            <div className='py-datagrid-header-right-container'>
                <div className="py-datagrid-title">{renderTitle(props.title)}</div>
            </div>
            <div className='py-datagrid-header-left-container'>
                <Controls {...pluginOptions} />
            </div>
        </div>
        {showTop && <Pagination {...pluginOptions} ref={paginationTopRef} />}
        <div className={`py-data-grid-table py-density-${density}`}>
            <ApiDataTable {...props} stickyHeader={props.stickyHeader !== false} quickSearch={props.quickSearch as any} storeOptions={storeOptions} onDataChange={onDataChange} ref={queryRef} tableRef={tableRef} />
        </div>
        {showBottom && <Pagination {...pluginOptions} ref={paginationRef} />}
    </>
}

export { GridX };
export type { GridXProps, GridXExtraProps };
