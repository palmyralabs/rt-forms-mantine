import { AutocompleteProps } from '@mantine/core';
interface helper {
    onValueChange: (d: any, label: string) => void;
    getOptionKey: (d: any) => any;
    getOptionValue: (d: any) => any;
    getOptionLabel?: (d: any) => string;
    renderOption?: (d: any, option?: any) => any;
    noOptionsLabel?: string | ((input: string) => string);
    addText?: string;
    addLabel?: string;
    onAddClick?: (text: string) => void;
}
declare const SmartLookup: (props: Omit<AutocompleteProps, "renderOption"> & helper) => import('react').JSX.Element;
export { SmartLookup };
