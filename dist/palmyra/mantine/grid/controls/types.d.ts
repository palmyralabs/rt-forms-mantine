import { IndicatorProps } from '@mantine/core';
import { ReactNode } from 'react';
import { IFilterGroupController } from '../base/useFilterGroups';
interface IPluginBtnControl {
    visible?: boolean;
    disabled?: boolean;
}
interface IColumnChooserControl extends IPluginBtnControl {
    title?: string;
    ungroupedLabel?: string;
    width?: string;
}
type DensityMode = 'compact' | 'standard' | 'comfortable';
interface IDensityControl extends IPluginBtnControl {
    title?: string;
    default?: DensityMode;
}
interface IQuickSearchControl extends IPluginBtnControl {
    placeholder?: string;
    delay?: number;
    fields?: string[];
}
interface IBackOption {
    visible?: boolean;
    label?: string;
    onClick?: () => void;
}
type HelperViewType = "inline" | "modal" | "drawer" | "popover";
interface IPluginHelperControl {
    visible?: boolean;
    customizedHelper?: ReactNode;
    viewType?: HelperViewType;
}
type FilterButtonPosition = "top" | "bottom";
interface IFilterIndicator extends IndicatorProps {
    showCount?: boolean;
}
interface IFilterControl extends IPluginBtnControl {
    helper?: IPluginHelperControl;
    buttonPosition?: FilterButtonPosition;
    indicator?: IFilterIndicator & {
        showCount?: boolean;
    };
    onKeyDown?: {
        onReset?: string;
        onApplyFilter?: string;
        disabled?: boolean;
    };
}
interface IDataGridDefaultControlConfig {
    add?: IPluginBtnControl;
    export?: IPluginBtnControl;
    quickSearch?: IQuickSearchControl;
    columnChooser?: IColumnChooserControl;
    filter?: IFilterControl | undefined;
    density?: IDensityControl;
    filterField?: ReactNode;
    customBtn?: ReactNode;
    aclCode?: string;
    addText?: string;
    onNewClick?: () => void;
    backOption?: boolean | IBackOption;
    setFilters?: (filters: any) => void;
    onClearFilters?: () => void;
    onFilter?: (filter: any, controller?: IFilterGroupController) => void;
    onReset?: (controller?: IFilterGroupController) => void;
}
export type { DensityMode, FilterButtonPosition, IBackOption, IColumnChooserControl, IDataGridDefaultControlConfig, IDensityControl, IFilterControl, IFilterIndicator, IPluginBtnControl, IPluginHelperControl, IQuickSearchControl };
