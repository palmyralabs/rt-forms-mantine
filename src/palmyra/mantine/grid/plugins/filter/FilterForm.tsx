import { Button } from "@mantine/core";
import {
    ColumnDefinition, DataGridPluginOptions,
    FieldGroupContainer, IForm, PalmyraForm, convertToField
} from "@palmyralabs/rt-forms";
import { setValueByKey } from "@palmyralabs/ts-utils";
import { RefObject, useRef, useState } from "react";
import { TbFilterShare, TbRefresh } from "react-icons/tb";
import getField from "./FieldGenerator";
import { IFilterGroupController } from "../../base/useFilterGroups";
import './FilterForm.css';

interface FilterOptions extends DataGridPluginOptions {
    onClose?: (filter: any) => void,
    column?: 1 | 2 | 3,
    defaultFilter?: Record<string, any>,
    onFilter?: (filter: any, controller?: IFilterGroupController) => void,
    onReset?: (controller?: IFilterGroupController) => void,
    filterController?: IFilterGroupController
}

const hasValue = (v: any): boolean => {
    if (v === null || v === undefined || v === '') return false;
    if (Array.isArray(v)) return v.some((x) => hasValue(x));
    if (typeof v === 'object') {
        return Object.values(v).some((x) => hasValue(x));
    }
    return true;
}

const FilterForm = (o: FilterOptions) => {
    const filterController = o.filterController;
    const formattedFilterValue = filterController
        ? { ...filterController.getGroup('filter') }
        : (o.queryRef.current.getCurrentFilter() || {});
    const filterRef: RefObject<IForm | null> = useRef<IForm>(null);
    const defaultFilter = o.defaultFilter || {};

    const [canAct, setCanAct] = useState<boolean>(
        () => Object.values(formattedFilterValue || {}).some((v) => hasValue(v))
    );

    const columns: ColumnDefinition[] = convertToField(o.columns);

    const recompute = () => setCanAct(hasAnyFieldValue());

    const hasAnyFieldValue = (): boolean => {
        const data = filterRef.current?.getData() || {};
        return Object.values(data).some((v) => hasValue(v));
    }

    const getFilterColumns = () => {
        return columns.map((column: ColumnDefinition, idx) => {
            return getField(column, column.label);
        });
    }

    const onClose = o.onClose || ((d) => { });

    Object.keys(defaultFilter || {}).map((k) => {
        const v = defaultFilter[k];
        setValueByKey(k, formattedFilterValue, v);
    })

    const setFilter = (d: any) => {
        if (filterController) {
            filterController.applyFilter('filter', d);
            onClose(d);
        }
        else if (o.queryRef.current) {
            o.queryRef.current.setFilter(d)
            onClose(d);
        }
        else
            console.warn('Query reference not found');
    }

    const reset = () => {
        if (!hasAnyFieldValue()) return;
        if (filterController) {
            filterController.reset('filter');
            onClose({});
        }
        else {
            setFilter({});
        }
        if (o.onReset) o.onReset(filterController);
    }

    const assignFilter = () => {
        if (!hasAnyFieldValue()) return;
        const formData = filterRef.current?.getData() || {};
        var filterData: Record<string, any> = {};

        Object.entries(formData).map(([key, value]) => {
            if (hasValue(value)) {
                filterData[key] = value;
            }
        })

        if (setFilter) {
            setFilter(filterData);
        };
        if (o.onFilter) o.onFilter(filterData, filterController);
    };

    const fieldGroupColumn = o.column || 2;

    return <div onMouseDown={(e) => e.stopPropagation()} className="filter-container">
        <div className="filter-form-scroll"
            onChange={recompute} onInput={recompute} onClick={recompute} onBlur={recompute}>
            <PalmyraForm formData={formattedFilterValue} ref={filterRef}>
                <FieldGroupContainer columns={fieldGroupColumn}>
                    {getFilterColumns()}
                </FieldGroupContainer>
            </PalmyraForm>
        </div>

        <div className="py-filter-button-container fixed-buttons">
            <Button className='py-reset-button' onClick={reset} disabled={!canAct} leftSection={<TbRefresh size={14} />}>
                Reset
            </Button>
            <Button className='py-filter-button' onClick={assignFilter} disabled={!canAct} leftSection={<TbFilterShare size={14} />}>
                Filter
            </Button>
        </div>
    </div>

}

export { FilterForm };
