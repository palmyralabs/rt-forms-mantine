import { useEffect, useRef, useState } from "react"
import { IPluginBtnControl } from "./types";
import { DataGridPluginOptions } from "@palmyralabs/rt-forms";
import { TextInput, rem } from "@mantine/core";
import { IoMdSearch } from "react-icons/io";
import { IFilterGroupController } from "../base/useFilterGroups";

interface IQuickSearchOptions extends Pick<DataGridPluginOptions, 'queryRef' | 'columns'>, IPluginBtnControl {
    width: string,
    attribute?: string,
    filterController?: IFilterGroupController
}

export type TextFieldVariants = 'outlined' | 'standard' | 'filled';

type TextFieldProps = React.ComponentProps<typeof TextInput>

const QuickSearch = (options: IQuickSearchOptions & TextFieldProps) => {
    const { width, queryRef, columns, attribute, filterController, visible: visibleProp, ...rest } = options;
    const [searchText, setSearchText] = useState<string>('');
    const searchTextRef = useRef<string>('');
    searchTextRef.current = searchText;
    const visible = visibleProp != false;

    useEffect(() => {
        if (!filterController) return;
        return filterController.subscribe(() => {
            const group = filterController.getGroup('quickSearch');
            const empty = !group || Object.keys(group).length === 0;
            if (empty && searchTextRef.current !== '') setSearchText('');
        });
    }, [filterController]);

    const onSearchTextChange = (event: any) => {
        const val: string = event.target.value;
        setSearchText(val);
        const hasText = val && val.length > 0;

        if (filterController && attribute) {
            filterController.onChange('quickSearch', hasText ? { [attribute]: val + '*' } : {});
            return;
        }
        if (queryRef?.current) {
            if (hasText)
                queryRef.current.setQuickSearch(val + '*');
            else {
                queryRef.current.setQuickSearch(null);
            }
        }
    };

    return <> {visible &&
        <TextInput
            value={searchText}
            rightSection={<IoMdSearch style={{ width: rem(18), height: rem(18) }}/>}
            onChange={onSearchTextChange}
            className="py-dataGrid-search-field"
            placeholder="Quick Search"
            {...rest}
        />
    }</>
}

export { QuickSearch }