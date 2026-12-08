import { ActionIcon, Group, Pagination, Text } from "@mantine/core";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { PageSizeSelect } from "./PageSizeSelect";
import { IPaginationView } from "./types";

function SecondaryPagination({ state }: { state: IPaginationView }) {
    const {
        opts, loading, totalRecords, rowsPerPage, currentPage, totalPages, startRecord, endRecord,
        pageSizeOptions, tier, kb, showSizeSelect, showRange, goto, onPageSizeChange, onKeyDown
    } = state;

    const isMini = tier === 'xs';
    const showWording = tier === 'xl';
    const secWithEdges = opts.withEdges ?? (tier === 'xl' || tier === 'lg');
    const secSiblings = opts.siblings ?? (tier === 'sm' ? 0 : 1);
    const showSecRange = showRange && (tier === 'xl' || tier === 'lg' || isMini);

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
                <ActionIcon variant="subtle" radius="xl" size="md" color="gray"
                    disabled={loading || currentPage <= 0}
                    onClick={() => goto(currentPage)} aria-label="Previous page">
                    <FiChevronLeft size={16} />
                </ActionIcon>
                <Text size="sm" fw={600} className="py-pagination-pill-label">{currentPage + 1}/{totalPages}</Text>
                <ActionIcon variant="subtle" radius="xl" size="md" color="gray"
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
                radius="xl"
                withControls={opts.withControls !== false}
                withEdges={secWithEdges}
                siblings={secSiblings}
                boundaries={opts.boundaries ?? 1} />
        </div>
    );

    return (
        <div className="py-pagination-wrapper">
            <Group justify="space-between" align="center" wrap="wrap" gap="sm" w="100%"
                className="py-pagination py-pagination-secondary"
                tabIndex={kb ? 0 : undefined} onKeyDown={onKeyDown}>
                <Group gap="xs" wrap="nowrap">
                    {secSize}
                    {showWording && secRange && <Text size="sm" c="dimmed">·</Text>}
                    {!isMini && secRange}
                </Group>
                {isMini && secRange}
                {secPill}
            </Group>
        </div>
    );
}

export { SecondaryPagination };
