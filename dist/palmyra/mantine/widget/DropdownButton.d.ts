import { IndicatorProps } from '@mantine/core';
import { JSX, RefObject } from 'react';
interface IDropdownButtonOptions {
    title: string;
    className?: string;
    disabled?: boolean;
    PrefixAdornment?: JSX.Element;
    children?: any;
    width?: string;
    hasFilter?: boolean;
    indicatorProps?: IndicatorProps;
}
interface IDropdown {
    open: () => void;
    close: () => void;
}
declare function DropdownButton(props: IDropdownButtonOptions & {
    ref?: RefObject<IDropdown | null>;
}): JSX.Element;
export { DropdownButton };
export type { IDropdown, IDropdownButtonOptions };
