import { ActionIcon, Group, NumberInput, Pagination, Select, Text } from "@mantine/core";
import { useViewportSize } from "@mantine/hooks";
import { DataGridPluginOptions } from "@palmyralabs/rt-forms";
import { delayGenerator } from "@palmyralabs/ts-utils";
import { RefObject, useCallback, useImperativeHandle, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiChevronsLeft, FiChevronsRight } from "react-icons/fi";
import './SelectablePagination.css';

interface IPaginationOptions {
    variant?: 'default' | 'secondary';
    compact?: boolean;
    responsive?: boolean;
    compactWidth?: number;
    pageSizePosition?: 'left' | 'right';
    keyboardNavigation?: boolean;
    showGoTo?: boolean;
    disableOnLoading?: boolean;
    showRange?: boolean;
    showPageSize?: boolean;
    align?: 'left' | 'center' | 'right' | 'apart';
    size?: string;
    radius?: string;
    withEdges?: boolean;
    withControls?: boolean;
    siblings?: number;
    boundaries?: number;
    jumpInterval?: number;
    onPageChange?: (page: number) => void;
}

function SelectablePagination(o: DataGridPluginOptions & { ref?: RefObject<{ refresh: () => void }> }) {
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
    const compactWidth = opts.compactWidth || 640;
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

    const compact = !!opts.compact || (isSecondary && responsive && width > 0 && width < compactWidth);
    const paginationRadius = (opts.radius as any) ?? (isSecondary ? 'xl' : 'sm');
    const paginationWithEdges = opts.withEdges ?? isSecondary;

    const goto = (page1Based: number) => {
        const target = page1Based - 1;
        if (page1Based == 0) pageQuery.gotoPage(0);
        if (page1Based < 1 || page1Based > totalPages) return;
        if (target === (pageQuery.getPageNo?.() || 0)) return;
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

    const sizeSelect = showSizeSelect ? (
        <Group gap={6} wrap="nowrap">
            <Text size="xs" c="dimmed">Rows per page</Text>
            <Select size="xs" className="py-pagination-size"
                value={String(rowsPerPage)}
                onChange={onPageSizeChange}
                disabled={loading}
                checkIconPosition="right"
                allowDeselect={false}
                comboboxProps={{ withinPortal: true }}
                data={pageSizeOptions.map((s) => ({ value: String(s), label: String(s) }))} />
        </Group>
    ) : null;

    return (
        <div className="py-pagination-wrapper">
            <Group justify={justify} align="center" wrap="wrap" gap="sm" w="100%"
                tabIndex={kb ? 0 : undefined} onKeyDown={onKeyDown} className="py-pagination">
                <Group gap="md" wrap="nowrap">
                    {!compact && pageSizePosition === 'left' && sizeSelect}
                    {!compact && showRange && (
                        <Text size="sm" c="dimmed" className="py-pagination-info">
                            Showing <b>{startRecord} – {endRecord}</b> of <b>{totalRecords}</b>
                        </Text>
                    )}
                </Group>

                <Group gap="md" wrap="nowrap" className={controlsClass}>
                    {!compact && pageSizePosition === 'right' && sizeSelect}

                    {compact ? (
                        <Group gap={6} wrap="nowrap">
                            <ActionIcon variant="default" size="md" disabled={loading || currentPage <= 0}
                                onClick={() => goto(currentPage)} aria-label="Previous page">
                                <FiChevronLeft size={16} />
                            </ActionIcon>
                            <Text size="sm" fw={500}>Page {currentPage + 1} / {totalPages}</Text>
                            <ActionIcon variant="default" size="md" disabled={loading || currentPage + 1 >= totalPages}
                                onClick={() => goto(currentPage + 2)} aria-label="Next page">
                                <FiChevronRight size={16} />
                            </ActionIcon>
                        </Group>
                    ) : (
                        <Group gap={6} wrap="nowrap">
                            {jumpInterval > 0 && (
                                <ActionIcon variant="default" size={(opts.size as any) || 'md'}
                                    radius={paginationRadius}
                                    disabled={loading || currentPage <= 0}
                                    onClick={jumpBack} aria-label={`Back ${jumpInterval} pages`}
                                    title={`Back ${jumpInterval} pages`}>
                                    <FiChevronsLeft size={16} />
                                </ActionIcon>
                            )}
                            <Pagination
                                total={totalPages}
                                value={currentPage + 1}
                                onChange={goto}
                                disabled={loading}
                                size={(opts.size as any) || 'sm'}
                                radius={paginationRadius}
                                withControls={opts.withControls !== false}
                                withEdges={paginationWithEdges && jumpInterval === 0}
                                siblings={opts.siblings ?? 1}
                                boundaries={opts.boundaries ?? 1} />
                            {jumpInterval > 0 && (
                                <ActionIcon variant="default" size={(opts.size as any) || 'md'}
                                    radius={paginationRadius}
                                    disabled={loading || currentPage + 1 >= totalPages}
                                    onClick={jumpForward} aria-label={`Forward ${jumpInterval} pages`}
                                    title={`Forward ${jumpInterval} pages`}>
                                    <FiChevronsRight size={16} />
                                </ActionIcon>
                            )}
                        </Group>
                    )}

                    {!compact && opts.showGoTo && (
                        <Group gap={6} wrap="nowrap">
                            <Text size="xs" c="dimmed">Go to</Text>
                            <NumberInput size="xs" className="py-pagination-goto"
                                min={1} max={totalPages} value={goInput}
                                onChange={onGoChange}
                                disabled={loading}
                                hideControls clampBehavior="strict" />
                        </Group>
                    )}
                </Group>
            </Group>
        </div>
    );
}

export { SelectablePagination };
export type { IPaginationOptions };
