import { useViewportSize } from "@mantine/hooks";
import { DataGridPluginOptions } from "@palmyralabs/rt-forms";
import { delayGenerator } from "@palmyralabs/ts-utils";
import { RefObject, useCallback, useImperativeHandle, useRef, useState } from "react";
import { IPagination, IPaginationOptions, IPaginationView, PaginationTier } from "./types";

type PaginationProps = DataGridPluginOptions & { ref?: RefObject<IPagination> };

function usePaginationView(o: PaginationProps): IPaginationView | null {
    const delay = useCallback(delayGenerator(50), []);
    const goDelay = useCallback(delayGenerator(400), []);
    const pageQuery: any = o.queryRef?.current;
    const [, setCount] = useState<number>(0);
    const [goInput, setGoInput] = useState<string | number>('');
    const goInputRef = useRef<string | number>('');
    const { width } = useViewportSize();

    useImperativeHandle(o.ref, () => ({
        refresh() {
            delay(() => setCount((d: number) => d + 1));
        }
    }), [o.ref]);

    if (!pageQuery) return null;

    const opts: IPaginationOptions = (o as any).paginationOptions || {};
    const isSecondary = (opts.variant || 'default') === 'secondary';
    const responsive = opts.responsive !== false;
    const pageSizePosition = opts.pageSizePosition || 'right';
    const kb = !!opts.keyboardNavigation;
    const align = opts.align || 'apart';

    const pageSizeOptions = Array.isArray(o.pageSize) ? o.pageSize : (o.pageSize ? [o.pageSize] : [20]);
    const totalRecords = pageQuery.getTotalRecords?.() || 0;
    const rowsPerPage = pageQuery.getQueryLimit?.()?.limit || pageSizeOptions[0] || 20;
    const currentPage = pageQuery.getPageNo?.() || 0;
    const totalPages = Math.ceil(totalRecords / rowsPerPage) || 0;
    const startRecord = totalRecords ? currentPage * rowsPerPage + 1 : 0;
    const endRecord = Math.min((currentPage + 1) * rowsPerPage, totalRecords);
    const loading = opts.disableOnLoading !== false && !!pageQuery.isLoading;

    const minPage = o.ignoreSinglePage ? 1 : 0;
    if (isNaN(totalPages) || totalPages <= minPage) return null;

    const vw = width > 0 ? width : 1200;
    const tier: PaginationTier = !responsive ? 'xl'
        : vw >= 1200 ? 'xl' : vw >= 700 ? 'lg' : vw >= 768 ? 'md' : vw >= 576 ? 'sm' : 'xs';
    const bigScreen = tier === 'xl' || tier === 'lg';
    const compact = !!opts.compact || tier === 'xs';
    const paginationRadius = (opts.radius as any) ?? 'md';
    const paginationWithEdges = opts.withEdges ?? bigScreen;
    const siblings = opts.siblings ?? (tier === 'sm' ? 0 : 1);
    const boundaries = opts.boundaries ?? 1;

    const goto = (page1Based: number) => {
        const target = page1Based - 1;
        if (page1Based == 0) pageQuery.gotoPage(0);
        if (page1Based < 1 || page1Based > totalPages) return;
        if (target === (pageQuery.getPageNo?.() || 0)) return;
        if (opts.beforePageChange && opts.beforePageChange(page1Based) === false) return;
        pageQuery.gotoPage(target);
        opts.onPageChange?.(page1Based);
    };
    const jumpInterval = opts.jumpInterval && opts.jumpInterval > 0 ? Math.floor(opts.jumpInterval) : 0;
    const jumpBack = () => goto(Math.max(currentPage + 1 - jumpInterval, 1));
    const jumpForward = () => goto(Math.min(currentPage + 1 + jumpInterval, totalPages));
    const onPageSizeChange = (value: string | null) => {
        if (!value) return;
        const next = parseInt(value, 10);
        if (next === (pageQuery.getQueryLimit?.()?.limit || rowsPerPage)) return;
        pageQuery.setPageSize(next);
    };
    const onGoChange = (v: any) => {
        setGoInput(v);
        goInputRef.current = v;
        goDelay(() => {
            const cur = goInputRef.current;
            if (cur === '' || cur === null || cur === undefined) goto(0);
            const n = Number(cur);
            if (n >= 1 && n <= totalPages) goto(n);
        });
    };

    const onKeyDown = kb ? (e: any) => {
        if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); goto(currentPage); }
        else if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); goto(currentPage + 2); }
        else if (e.key === 'Home') { e.preventDefault(); goto(1); }
        else if (e.key === 'End') { e.preventDefault(); goto(totalPages); }
    } : undefined;

    const showSizeSelect = opts.showPageSize !== false && pageSizeOptions.length > 1;
    const showRange = opts.showRange !== false;
    const justify = align === 'apart' ? 'space-between' : align === 'center' ? 'center' : align === 'right' ? 'flex-end' : 'flex-start';
    const controlsClass = 'py-pagination-controls' + (align === 'apart' ? '' : ' py-pagination-controls-inline');

    return {
        opts, loading, totalRecords, rowsPerPage, currentPage, totalPages, startRecord, endRecord,
        pageSizeOptions, tier, bigScreen, compact, isSecondary, kb, pageSizePosition,
        paginationRadius, paginationWithEdges, siblings, boundaries, jumpInterval,
        showSizeSelect, showRange, justify, controlsClass, goInput,
        goto, jumpBack, jumpForward, onPageSizeChange, onGoChange, onKeyDown
    };
}

export { usePaginationView };
export type { PaginationProps };
