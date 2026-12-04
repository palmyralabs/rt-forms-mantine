import { ReactNode } from "react";
import { IFilterGroupController } from "../base/useFilterGroups";

interface IPluginBtnControl {
    visible?: boolean,
    disabled?: boolean
}

interface IColumnChooserControl extends IPluginBtnControl {
    title?: string,
    ungroupedLabel?: string,
    width?: string,
}

interface IQuickSearchControl extends IPluginBtnControl {
    placeholder?: string,
}

interface IBackOption {
    visible?: boolean,
    label?: string,
    onClick?: () => void,
}

interface IDataGridDefaultControlConfig {
    add?: IPluginBtnControl,
    export?: IPluginBtnControl,
    quickSearch?: IQuickSearchControl,
    columnChooser?: IColumnChooserControl,

    filterField?: ReactNode,
    customBtn?: ReactNode,
    aclCode?: string,
    addText?: string,
    onNewClick?: () => void,
    backOption?: boolean | IBackOption,
    filters?: Record<string, any>,
    setFilters?: (filters: any) => void,
    onClearFilters?: () => void,
    onFilter?: (filter: any, controller?: IFilterGroupController) => void,
    onReset?: (controller?: IFilterGroupController) => void,
}

export type { IPluginBtnControl, IQuickSearchControl, IColumnChooserControl, IBackOption, IDataGridDefaultControlConfig }