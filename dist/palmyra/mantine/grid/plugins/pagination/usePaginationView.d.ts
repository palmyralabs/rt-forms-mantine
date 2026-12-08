import { DataGridPluginOptions } from '@palmyralabs/rt-forms';
import { RefObject } from 'react';
import { IPagination, IPaginationView } from './types';
type PaginationProps = DataGridPluginOptions & {
    ref?: RefObject<IPagination>;
};
declare function usePaginationView(o: PaginationProps): IPaginationView | null;
export { usePaginationView };
export type { PaginationProps };
