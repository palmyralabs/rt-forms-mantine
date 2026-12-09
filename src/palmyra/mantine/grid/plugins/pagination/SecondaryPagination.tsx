import { ActionIcon, Group, NumberInput, Pagination, Text } from "@mantine/core";
import { FiChevronLeft, FiChevronRight, FiChevronsLeft, FiChevronsRight } from "react-icons/fi";
import { PageSizeSelect } from "./PageSizeSelect";
import { IPaginationView } from "./types";

function SecondaryPagination({ state }: { state: IPaginationView }) {
    const {
        opts, loading, totalRecords, rowsPerPage, currentPage, totalPages, startRecord, endRecord,
        pageSizeOptions, tier, bigScreen, kb, pageSizePosition, showSizeSelect, showRange, justify,
        jumpInterval, goInput, goto, jumpBack, jumpForward, onPageSizeChange, onGoChange, onKeyDown
    } = state;

    const isMini = tier === 'xs';
    const showWording = tier === 'xl';
    const secWithEdges = opts.withEdges ?? (tier === 'xl' || tier === 'lg');
    const secSiblings = opts.siblings ?? (tier === 'sm' ? 0 : 1);
    const secRadius = (opts.radius as any) ?? 'xl';
    const showSecRange = showRange && (tier === 'xl' || tier === 'lg' || isMini);
    const showGoTo = !!opts.showGoTo && (tier === 'xl' || tier === 'lg');
    const showJump = jumpInterval > 0 && bigScreen && !isMini;
    const sizeOnLeft = pageSizePosition !== 'right';

    const secSize = showSizeSelect ? (
        <Group gap={6} wrap="nowrap">
            {showWording && <Text size="sm" c="dimmed">Show</Text>}
            <PageSizeSelect value={rowsPerPage} options={pageSizeOptions} disabled={loading} onChange={onPageSizeChange} />
            {showWording && <Text size="sm" c="dimmed">per page</Text>}
        </Group>
    ) : null;

    const secRange = showSecRange ? (
        <Text size="sm" c="dimmed" className="py-pagination-info">
            {isMini
                ? (<><b>{startRecord}–{endRecord}</b>/{totalRecords}</>)
                : (<><b>{startRecord} – {endRecord}</b> of <b>{totalRecords}</b></>)}
        </Text>
    ) : null;

    const secPill = isMini ? (
        <div className="py-pagination-pill">
            <Group gap={6} wrap="nowrap" align="center">
                <ActionIcon variant="subtle" radius={secRadius} size="md" color="gray"
                    disabled={loading || currentPage <= 0}
                    onClick={() => goto(currentPage)} aria-label="Previous page">
                    <FiChevronLeft size={16} />
                </ActionIcon>
                <Text size="sm" fw={600} className="py-pagination-pill-label">{currentPage + 1}/{totalPages}</Text>
                <ActionIcon variant="subtle" radius={secRadius} size="md" color="gray"
                    disabled={loading || currentPage + 1 >= totalPages}
                    onClick={() => goto(currentPage + 2)} aria-label="Next page">
                    <FiChevronRight size={16} />
                </ActionIcon>
            </Group>
        </div>
    ) : (
        <div className="py-pagination-pill">
            <Pagination
                total={totalPages}
                value={currentPage + 1}
                onChange={goto}
                disabled={loading}
                size={(opts.size as any) || 'sm'}
                radius={secRadius}
                withControls={opts.withControls !== false}
                withEdges={secWithEdges && !showJump}
                siblings={secSiblings}
                boundaries={opts.boundaries ?? 1} />
        </div>
    );

    const jumpBackBtn = showJump ? (
        <ActionIcon variant="subtle" radius={secRadius} size="md" color="gray"
            className="py-pagination-jump"
            disabled={loading || currentPage <= 0}
            onClick={jumpBack} aria-label={`Back ${jumpInterval} pages`} title={`Back ${jumpInterval} pages`}>
            <FiChevronsLeft size={16} />
        </ActionIcon>
    ) : null;

    const jumpForwardBtn = showJump ? (
        <ActionIcon variant="subtle" radius={secRadius} size="md" color="gray"
            className="py-pagination-jump"
            disabled={loading || currentPage + 1 >= totalPages}
            onClick={jumpForward} aria-label={`Forward ${jumpInterval} pages`} title={`Forward ${jumpInterval} pages`}>
            <FiChevronsRight size={16} />
        </ActionIcon>
    ) : null;

    const goToNode = showGoTo ? (
        <Group gap={6} wrap="nowrap">
            <Text size="xs" c="dimmed">Go to</Text>
            <NumberInput size="xs" className="py-pagination-goto"
                min={1} max={totalPages} value={goInput}
                onChange={onGoChange}
                disabled={loading}
                hideControls clampBehavior="strict" />
        </Group>
    ) : null;

    return (
        <div className="py-pagination-wrapper">
            <Group justify={justify} align="center" wrap="wrap" gap="sm" w="100%"
                className="py-pagination py-pagination-secondary"
                tabIndex={kb ? 0 : undefined} onKeyDown={onKeyDown}>
                <Group gap="xs" wrap="nowrap">
                    {sizeOnLeft && secSize}
                    {sizeOnLeft && showWording && secRange && <Text size="sm" c="dimmed">·</Text>}
                    {!isMini && secRange}
                </Group>
                {isMini && secRange}
                <Group gap="sm" wrap="nowrap">
                    {!sizeOnLeft && secSize}
                    <Group gap={6} wrap="nowrap">
                        {jumpBackBtn}
                        {secPill}
                        {jumpForwardBtn}
                    </Group>
                    {goToNode}
                </Group>
            </Group>
        </div>
    );
}

export { SecondaryPagination };
