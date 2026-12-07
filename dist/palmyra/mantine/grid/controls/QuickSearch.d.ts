import { IPluginBtnControl } from './types';
import { DataGridPluginOptions } from '@palmyralabs/rt-forms';
import { TextInput } from '@mantine/core';
import { IFilterGroupController } from '../base/useFilterGroups';
interface IQuickSearchOptions extends Pick<DataGridPluginOptions, 'queryRef' | 'columns'>, IPluginBtnControl {
    width: string;
    attribute?: string;
    placeholder?: string;
    delay?: number;
    fields?: string[];
    filterController?: IFilterGroupController;
}
export type TextFieldVariants = 'outlined' | 'standard' | 'filled';
type TextFieldProps = React.ComponentProps<typeof TextInput>;
declare const QuickSearch: (options: IQuickSearchOptions & TextFieldProps) => import('react').JSX.Element;
export { QuickSearch };
