import { CompactPagination } from "./CompactPagination";
import { DefaultPagination } from "./DefaultPagination";
import { SecondaryPagination } from "./SecondaryPagination";
import { IPaginationOptions } from "./types";
import { PaginationProps, usePaginationView } from "./usePaginationView";
import './SelectablePagination.css';

function SelectablePagination(o: PaginationProps) {
    const state = usePaginationView(o);
    if (!state) return null;

    if (state.isSecondary)
        return <SecondaryPagination state={state} />;

    if (state.compact)
        return <CompactPagination state={state} />;

    return <DefaultPagination state={state} />;
}

export { SelectablePagination };
export type { IPaginationOptions };
