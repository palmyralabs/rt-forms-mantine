import { DataGridPluginOptions } from '@palmyralabs/rt-forms';
import { RefObject } from 'react';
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
}
declare function SelectablePagination(o: DataGridPluginOptions & {
    ref?: RefObject<{
        refresh: () => void;
    }>;
}): import('react').JSX.Element;
export { SelectablePagination };
export type { IPaginationOptions };
