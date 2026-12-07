import { DataGridPluginOptions } from '@palmyralabs/rt-forms';
import { IFilterControl } from './types';
interface IFilterInput extends DataGridPluginOptions {
    width?: string;
    onFilter?: (filter: any, controller?: any) => void;
    onReset?: (controller?: any) => void;
    filterProps: IFilterControl | undefined;
}
declare const FilterButton: (o: IFilterInput) => import('react').JSX.Element;
export { FilterButton };
