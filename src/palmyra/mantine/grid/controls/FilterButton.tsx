import { IndicatorProps } from "@mantine/core";
import { DataGridPluginOptions } from "@palmyralabs/rt-forms";
import { useRef, useState } from "react";
import { TbFilterShare } from "react-icons/tb";
import { DropdownButton, IDropdown } from "../../widget";
import { FilterForm } from "../plugins/filter/FilterForm";
import { IFilterControl } from "./types";

interface IFilterInput extends DataGridPluginOptions {
    width?: string;
    onFilter?: (filter: any, controller?: any) => void;
    onReset?: (controller?: any) => void;
    filterProps?: IFilterControl;
}

const FilterButton = (o: IFilterInput) => {
    const buttonRef = useRef<IDropdown>(null);
    const plugin = o.getPluginOptions ? o.getPluginOptions() : undefined;
    const filterCfg = plugin?.filter || {};
    const [hasFilter, setHasFilter] = useState<boolean>(false);
    const [count, setCount] = useState<number>(0);

    const { showCount, ...restIndicator } = filterCfg?.indicator || {};
    const indicatorProps: IndicatorProps = {
        ...restIndicator,
        ...(showCount && count > 0 ? { label: count, size: restIndicator.size ?? 20 } : {})
    };

    return (
        <DropdownButton
            title="Filter"
            ref={buttonRef}
            hasFilter={hasFilter}
            width={o.width || '650'}
            disabled={filterCfg.disabled}
            PrefixAdornment={<TbFilterShare />}
            indicatorProps={indicatorProps}
        >
            <FilterForm
                {...o}
                setHasFilter={setHasFilter}
                setFilterCount={setCount}
                onClose={() => buttonRef.current?.close()}

            />
        </DropdownButton>)
}

export { FilterButton };
