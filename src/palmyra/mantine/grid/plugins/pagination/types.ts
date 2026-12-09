interface IPaginationOptions {
    variant?: 'default' | 'secondary';
    mode?: 'pages' | 'loadMore';
    loadMoreLabel?: string;
    endLabel?: string;
    compact?: boolean;
    responsive?: boolean;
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
    beforePageChange?: (page: number) => boolean;
    onPageChange?: (page: number) => void;
}

interface IPagination {
    refresh: () => void;
}

type PaginationTier = 'xl' | 'lg' | 'md' | 'sm' | 'xs';

interface IPaginationView {
    opts: IPaginationOptions;
    loading: boolean;
    totalRecords: number;
    rowsPerPage: number;
    currentPage: number;
    totalPages: number;
    startRecord: number;
    endRecord: number;
    pageSizeOptions: number[];
    tier: PaginationTier;
    bigScreen: boolean;
    compact: boolean;
    isSecondary: boolean;
    kb: boolean;
    pageSizePosition: 'left' | 'right';
    paginationRadius: any;
    paginationWithEdges: boolean;
    siblings: number;
    boundaries: number;
    jumpInterval: number;
    showSizeSelect: boolean;
    showRange: boolean;
    justify: string;
    controlsClass: string;
    goInput: string | number;
    goto: (page1Based: number) => void;
    jumpBack: () => void;
    jumpForward: () => void;
    onPageSizeChange: (value: string | null) => void;
    onGoChange: (value: any) => void;
    onKeyDown?: (e: any) => void;
}

export type { IPaginationOptions, PaginationTier, IPaginationView, IPagination };
