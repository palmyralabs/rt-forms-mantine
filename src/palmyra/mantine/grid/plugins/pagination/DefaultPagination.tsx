import { ActionIcon, Group, NumberInput, Pagination, Text } from "@mantine/core";
import { FiChevronsLeft, FiChevronsRight } from "react-icons/fi";
import { PageSizeSelect } from "./PageSizeSelect";
import { IPaginationView } from "./types";

function DefaultPagination({ state }: { state: IPaginationView }) {
    const {
        opts, loading, totalRecords, rowsPerPage, currentPage, totalPages, startRecord, endRecord,
        pageSizeOptions, tier, bigScreen, kb, pageSizePosition, paginationRadius, paginationWithEdges,
        siblings, boundaries, jumpInterval, showSizeSelect, showRange, justify, controlsClass, goInput,
        goto, jumpBack, jumpForward, onPageSizeChange, onGoChange, onKeyDown
    } = state;

    const sizeSelect = showSizeSelect ? (
        <Group gap={6} wrap="nowrap">
            {bigScreen && <Text size="xs" c="dimmed">Rows per page</Text>}
            <PageSizeSelect value={rowsPerPage} options={pageSizeOptions} disabled={loading} onChange={onPageSizeChange} />
        </Group>
    ) : null;

    const rangeNode = !showRange ? null : (
        <Text size="sm" c="dimmed" className="py-pagination-info">
            {(tier === 'sm' || tier === 'xs')
                ? (<><b>{startRecord} – {endRecord}</b> of <b>{totalRecords}</b></>)
                : (tier === 'md')
                    ? (<>Showing <b>{startRecord} – {endRecord}</b> of <b>{totalRecords}</b></>)
                    : (<>Showing <b>{startRecord} – {endRecord}</b> of <b>{totalRecords}</b> Results</>)}
        </Text>
    );

    const pagerGroup = (
        <Group gap={6} wrap="nowrap">
            {jumpInterval > 0 && bigScreen && (
                <ActionIcon variant="default" size={(opts.size as any) || 'md'}
                    radius={paginationRadius} className="py-pagination-jump"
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
                siblings={siblings}
                boundaries={boundaries} />
            {jumpInterval > 0 && bigScreen && (
                <ActionIcon variant="default" size={(opts.size as any) || 'md'}
                    radius={paginationRadius} className="py-pagination-jump"
                    disabled={loading || currentPage + 1 >= totalPages}
                    onClick={jumpForward} aria-label={`Forward ${jumpInterval} pages`}
                    title={`Forward ${jumpInterval} pages`}>
                    <FiChevronsRight size={16} />
                </ActionIcon>
            )}
        </Group>
    );

    return (
        <div className="py-pagination-wrapper">
            <Group justify={justify} align="center" wrap="wrap" gap="sm" w="100%"
                tabIndex={kb ? 0 : undefined} onKeyDown={onKeyDown} className="py-pagination">
                <Group gap="md" wrap="nowrap">
                    {pageSizePosition === 'left' && sizeSelect}
                    {rangeNode}
                </Group>

                <Group gap="md" wrap="nowrap" className={controlsClass}>
                    {pageSizePosition === 'right' && sizeSelect}
                    {pagerGroup}
                    {opts.showGoTo && (tier === 'xl' || tier === 'lg') && (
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

export { DefaultPagination };
