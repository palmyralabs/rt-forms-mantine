import { ActionIcon, Group, Text } from "@mantine/core";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { PageSizeSelect } from "./PageSizeSelect";
import { IPaginationView } from "./types";

function CompactPagination({ state }: { state: IPaginationView }) {
    const {
        loading, totalRecords, rowsPerPage, currentPage, totalPages, startRecord, endRecord,
        pageSizeOptions, kb, pageSizePosition, paginationRadius, showSizeSelect, showRange, justify,
        goto, onPageSizeChange, onKeyDown
    } = state;

    const sizeSelect = showSizeSelect ? (
        <PageSizeSelect value={rowsPerPage} options={pageSizeOptions} disabled={loading} onChange={onPageSizeChange} />
    ) : null;

    const pager = (
        <Group gap={4} wrap="nowrap">
            <ActionIcon variant="default" size="md" radius={paginationRadius}
                disabled={loading || currentPage <= 0}
                onClick={() => goto(currentPage)} aria-label="Previous page">
                <FiChevronLeft size={16} />
            </ActionIcon>
            <Text size="sm" fw={500}>{currentPage + 1}/{totalPages}</Text>
            <ActionIcon variant="default" size="md" radius={paginationRadius}
                disabled={loading || currentPage + 1 >= totalPages}
                onClick={() => goto(currentPage + 2)} aria-label="Next page">
                <FiChevronRight size={16} />
            </ActionIcon>
        </Group>
    );

    return (
        <div className="py-pagination-wrapper">
            <Group className="py-pagination py-pagination-compact"
                justify={justify} align="center" wrap="nowrap" gap="xs" w="100%"
                tabIndex={kb ? 0 : undefined} onKeyDown={onKeyDown}>
                {pageSizePosition === 'left' && sizeSelect}
                {showRange && (
                    <Text size="sm" fw={600} className="py-pagination-info">
                        {startRecord}–{endRecord}/{totalRecords}
                    </Text>
                )}
                {pageSizePosition === 'right' && sizeSelect}
                {pager}
            </Group>
        </div>
    );
}

export { CompactPagination };
