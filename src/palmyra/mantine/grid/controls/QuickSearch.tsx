import { useEffect, useMemo, useRef, useState } from "react"
import { IPluginBtnControl } from "./types";
import { DataGridPluginOptions } from "@palmyralabs/rt-forms";
import { TextInput, rem } from "@mantine/core";
import { IoMdSearch, IoMdClose } from "react-icons/io";
import { IFilterGroupController } from "../base/useFilterGroups";
import "./QuickSearch.css";
import { delayGenerator } from "@palmyralabs/ts-utils";

interface IQuickSearchOptions extends Pick<DataGridPluginOptions, 'queryRef' | 'columns'>, IPluginBtnControl {
    width: string,
    attribute?: string,
    placeholder?: string,
    delay?: number,
    fields?: string[],
    filterController?: IFilterGroupController
}

export type TextFieldVariants = 'outlined' | 'standard' | 'filled';

type TextFieldProps = React.ComponentProps<typeof TextInput>

const QuickSearch = (options: IQuickSearchOptions & TextFieldProps) => {
    const { width, queryRef, columns, attribute, fields, filterController, visible: visibleProp, placeholder, delay, ...rest } = options;
    const delayX = useMemo(() => delayGenerator(delay ?? 300), [delay]);
    const [searchText, setSearchText] = useState<string>('');
    const searchTextRef = useRef<string>('');
    searchTextRef.current = searchText;
    const visible = visibleProp != false;
    const hasText = searchText.length > 0;

    useEffect(() => {
        if (!filterController) return;
        return filterController.subscribe(() => {
            const group = filterController.getGroup('quickSearch');
            const empty = !group || Object.keys(group).length === 0;
            if (empty && searchTextRef.current !== '') setSearchText('');
        });
    }, [filterController]);

    const applySearch = (val: string) => {
        const has = val && val.length > 0;
        const attr = attribute || '_quickSearch';

        if (filterController) {
            if (!has) {
                filterController.onChange('quickSearch', {});
                return;
            }
            const value: Record<string, any> = { [attr]: '*' + val + '*' };
            if (fields && fields.length > 0) {
                value._quickSearchFields = fields.join(',');
            }
            filterController.onChange('quickSearch', value);
            return;
        }
        if (queryRef?.current) {
            if (has)
                queryRef.current.setQuickSearch('*' + val + '*');
            else {
                queryRef.current.setQuickSearch(null);
            }
        }
    };

    const onSearchTextChange = (event: any) => {
        const val = event.target.value;
        setSearchText(val);
        delayX(() => applySearch(val));
    };

    const clearSearch = () => {
        setSearchText('');
        applySearch('');
    };

    return <> {visible &&
        <TextInput
            value={searchText}
            rightSection={
                <span className="py-quicksearch-adornment">
                    <IoMdSearch
                        className={"py-quicksearch-icon py-quicksearch-search" + (hasText ? " is-hidden" : "")}
                        style={{ width: rem(18), height: rem(18) }} />
                    <IoMdClose
                        role="button"
                        aria-label="Clear search"
                        onClick={clearSearch}
                        className={"py-quicksearch-icon py-quicksearch-clear" + (hasText ? " is-visible" : "")}
                        style={{ width: rem(18), height: rem(18) }} />
                </span>
            }
            onChange={onSearchTextChange}
            className="py-dataGrid-search-field"
            placeholder={placeholder || 'Quick Search'}
            {...rest}
        />
    }</>
}

export { QuickSearch }