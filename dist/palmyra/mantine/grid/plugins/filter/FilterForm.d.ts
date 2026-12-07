import { DataGridPluginOptions } from '@palmyralabs/rt-forms';
import { IFilterGroupController } from '../../base/useFilterGroups';
import { FilterButtonPosition, IFilterControl, IPluginHelperControl } from '../../controls';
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
declare const FilterForm: (o: FilterOptions) => import('react').JSX.Element;
export { FilterForm };
