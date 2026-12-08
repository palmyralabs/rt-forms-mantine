
import { Button, Drawer, HoverCard, Modal } from "@mantine/core";
import { getHotkeyHandler, HotkeyItem, useHotkeys } from "@mantine/hooks";
import {
    ColumnDefinition,
    convertToField,
    DataGridPluginOptions,
    FieldGroupContainer, IForm, PalmyraForm
} from "@palmyralabs/rt-forms";
import { getValueByKey, setValueByKey } from "@palmyralabs/ts-utils";
import { RefObject, useRef, useState } from "react";
import { TbFilterShare, TbRefresh } from "react-icons/tb";
import { IFilterGroupController } from "../../base/useFilterGroups";
import { FilterButtonPosition, IFilterControl, IPluginHelperControl } from "../../controls";
import getField from "./FieldGenerator";
import './FilterForm.css';
import { HelperGuide } from "./HelperGuide";

interface FilterOptions extends DataGridPluginOptions {
    onClose?: (filter: any) => void;
    column?: 1 | 2 | 3;
    defaultFilter?: Record<string, any>;
    onFilter?: (filter: any, controller?: IFilterGroupController) => void;
    onReset?: (controller?: IFilterGroupController) => void;
    filterController?: IFilterGroupController;
    helper?: IPluginHelperControl;
    buttonPosition?: FilterButtonPosition;
    setHasFilter?: (v: boolean) => void;
    setFilterCount?: (n: number) => void;
    filterProps?: IFilterControl;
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
    const [showHelp, setShowHelp] = useState(false);

    const plugin = o.getPluginOptions ? o.getPluginOptions() : "";
    const helper = plugin?.filter?.helper || plugin?.helper || o.helper;
    const helperView = helper?.viewType || "popover";
    const buttonPosition = plugin?.filter?.buttonPosition || o.buttonPosition || "bottom";

    const helperContent = helper?.customizedHelper || <HelperGuide />;
    const filterProps = plugin?.filter || o.filterProps;
    const resetFilterKey = filterProps?.onKeyDown?.onReset ?? '';
    const applyFilterKey = filterProps?.onKeyDown?.onApplyFilter ?? '';
    const disabledOnKeyDown = filterProps?.onKeyDown?.disabled;

    const toggleHelper = () => {
        if (helperView === "inline") {
            setShowHelp((prev) => !prev)
        }
    }

    const onFilterCb = plugin?.onFilter || o.onFilter;
    const onResetCb = plugin?.onReset || o.onReset;

    const [canAct, setCanAct] = useState<boolean>(
        () => Object.values(formattedFilterValue || {}).some((v) => hasValue(v))
    );

    const columns: ColumnDefinition[] = convertToField(o.columns);

    const rawColumnByAttribute: Record<string, any> = {};
    (o.columns || []).forEach((c: any) => {
        if (c?.attribute) rawColumnByAttribute[c.attribute] = c;
    });

    const collapseLookupValues = (data: any) => {
        Object.keys(rawColumnByAttribute).forEach((attr) => {
            const rawCol = rawColumnByAttribute[attr];
            if (rawCol.type !== 'serverlookup' && rawCol.type !== 'autoComplete') return;
            const v: any = getValueByKey(attr, data);
            if (v === null || v === undefined || v === '') return;
            const labelAttr = rawCol.queryOptions?.labelAttribute || rawCol.lookupOptions?.labelAttribute;
            const toScalar = (rec: any) => (rec && typeof rec === 'object')
                ? (labelAttr ? rec[labelAttr] : rec) : rec;
            const scalar = Array.isArray(v) ? v.map(toScalar) : toScalar(v);
            const paramKey = rawCol.queryOptions?.queryAttribute;
            if (paramKey && paramKey !== attr) {
                setValueByKey(attr, data, undefined as any);
                setValueByKey(paramKey, data, scalar);
            } else {
                setValueByKey(attr, data, scalar);
            }
        });
    };

    const recompute = () => setCanAct(hasAnyFieldValue());

    const hasAnyFieldValue = (): boolean => {
        const data = filterRef.current?.getData() || {};
        if (Object.values(data).some((v) => hasValue(v))) return true;
        const applied = filterController
            ? filterController.getGroup('filter')
            : (o.queryRef.current?.getCurrentFilter?.() || {});
        return Object.values(applied || {}).some((v) => hasValue(v));
    }

    const getFilterColumns = () => {
        return columns.map((column: ColumnDefinition) => {
            const col: any = column;
            const rawCol = rawColumnByAttribute[col.attribute] || {};
            const type = rawCol.type === 'select' ? 'select' : col.type;
            const placeholder = col.placeholder
                || (typeof column.label === 'string' ? `Enter ${column.label}` : undefined);
            const fieldDef = {
                ...col,
                type,
                placeholder,
                multiple: rawCol.multiple,
                queryOptions: rawCol.queryOptions,
                lookupOptions: rawCol.lookupOptions,
                fetchDefault: rawCol.fetchDefault,
                pageSize: rawCol.pageSize,
                defaultParams: rawCol.defaultParams,
                min: rawCol.min,
                max: rawCol.max,
                valueAsLabel: rawCol.type === 'serverlookup'
            };
            return getField(fieldDef, column.label);
        });
    }

    const onClose = o.onClose || ((d) => { });

    Object.keys(defaultFilter || {}).map((k) => {
        const v = defaultFilter[k];
        setValueByKey(k, formattedFilterValue, v);
    });

    const setFilter = (d: any) => {
        if (filterController) {
            filterController.applyFilter('filter', d);
            onClose(d);
        }
        else if (o.queryRef.current) {
            o.queryRef.current.setFilter(d);
            onClose(d);
        }
        else {
            console.warn('Query reference not found');
        }
    }

    const reset = () => {
        o?.setHasFilter?.(false);
        o?.setFilterCount?.(0);
        if (!hasAnyFieldValue()) return;

        if (filterController) {
            filterController.reset('filter');
            onClose({});
        }
        else {
            setFilter({});
        }

        if (onResetCb) onResetCb(filterController);
    }

    const assignFilter = () => {
        if (!hasAnyFieldValue()) {
            o.setHasFilter?.(false);
            o.setFilterCount?.(0);
            return;
        }

        const liveData = filterRef.current?.getData() || {};
        const formData = structuredClone(liveData);
        collapseLookupValues(formData);
        const filterData: Record<string, any> = {};

        for (const [key, value] of Object.entries(formData)) {
            if (typeof value === 'string' && value?.length > 7000) {
                alert(key);  //dummy alert message for avoid api call !!! 
                return;
            }

            if (hasValue(value)) {
                filterData[key] = value;
            }
        }

        o.setHasFilter?.(true);
        o.setFilterCount?.(Object.keys(filterData).length);
        setFilter(filterData);

        if (onFilterCb) onFilterCb(filterData, filterController);
    };

    const fieldGroupColumn = o.column || 2;

    const HelpBtn = (
        <button
            type="button"
            className={`filter-help-toggle ${showHelp ? "active" : ""}`}
            onClick={toggleHelper}
        >
            {showHelp ? "× Close Guide" : "? Help"}
        </button>
    );

    const renderHelpButton = () => {
        if (!helper?.visible) return null;

        if (helperView === "popover") {
            return (
                <HoverCard
                    position="bottom-start"
                    shadow="md"
                    width={500}
                    withArrow
                    withinPortal
                    zIndex={999}
                    openDelay={200}
                    closeDelay={300}
                >
                    <HoverCard.Target>
                        <span style={{ display: "inline-flex" }}>
                            {HelpBtn}
                        </span>
                    </HoverCard.Target>

                    <HoverCard.Dropdown>
                        <div className="filter-helper-popup">
                            {helperContent}
                        </div>
                    </HoverCard.Dropdown>
                </HoverCard>
            );
        }

        if (helperView === "modal") {
            return (
                <>
                    {HelpBtn}
                    <Modal
                        zIndex={999}
                        opened={showHelp}
                        onClose={() => setShowHelp(false)}
                        title="Process Guide"
                        centered
                        size="lg"
                        overlayProps={{ backgroundOpacity: 0.45, blur: 2 }}
                    >
                        <div className="filter-helper-modal">
                            {helperContent}
                        </div>
                    </Modal>
                </>
            );
        }

        if (helperView === "drawer") {
            return (
                <>
                    {HelpBtn}
                    <Drawer
                        zIndex={999}
                        opened={showHelp}
                        onClose={() => setShowHelp(false)}
                        title="Process Guide"
                        position="right"
                        size="550px"
                        overlayProps={{ backgroundOpacity: 0.35 }}
                    >
                        <div className="filter-helper-drawer">
                            {helperContent}
                        </div>
                    </Drawer>
                </>
            );
        }

        return HelpBtn;
    };

    const inlineGuide = helper?.visible === true && helperView === "inline"
        ? (
            <div className={`filter-guide-wrapper ${showHelp ? "expanded" : ""}`}>
                {helperContent}
            </div>
        )
        : null;

    const buttonBar = (
        <div className={`py-filter-button-container fixed-buttons ${buttonPosition === "top" ? "buttons-top" : "buttons-bottom"}`} >
            <div className="py-filter-button-left">
                {renderHelpButton()}
            </div>
            <div className="py-filter-button-right">
                <Button
                    className={`py-reset-button${!canAct ? ' py-reset-button-disabled' : ''}`}
                    onClick={reset}
                    disabled={!canAct}
                    leftSection={<TbRefresh size={14} />}
                >
                    Reset
                </Button>

                <Button
                    className={`py-filter-button${!canAct ? ' py-filter-button-disabled' : ''}`}
                    onClick={assignFilter}
                    disabled={!canAct}
                    leftSection={<TbFilterShare size={14} />}
                >
                    Filter
                </Button>
            </div>
        </div>
    );

    const hotkeys: HotkeyItem[] = [
        [applyFilterKey, () => assignFilter()],
        [resetFilterKey, () => reset()],
    ];

    useHotkeys(hotkeys);

    const handleOnKeyDown = getHotkeyHandler(hotkeys);

    return (
        <div className="filter-container" onMouseDown={(e) => e.stopPropagation()}
            onKeyDown={disabledOnKeyDown ? undefined : handleOnKeyDown} >
            <div>
                {buttonPosition === "top" && buttonBar}

                {inlineGuide}

                <div
                    className="filter-form-scroll"
                    onChange={recompute}
                    onInput={recompute}
                    onClick={recompute}
                    onBlur={recompute}
                >
                    <PalmyraForm formData={formattedFilterValue} ref={filterRef}>
                        <FieldGroupContainer columns={fieldGroupColumn}>
                            {getFilterColumns()}
                        </FieldGroupContainer>
                    </PalmyraForm>
                </div>

                {buttonPosition !== "top" && buttonBar}
            </div>
        </div>
    );
}

export { FilterForm };

