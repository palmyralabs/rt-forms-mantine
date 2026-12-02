import { AutocompleteProps } from '@mantine/core';
interface helper {
    onValueChange: (d: any, label: string) => void;
    getOptionKey: (d: any) => any;
    getOptionValue: (d: any) => any;
    getOptionLabel?: (d: any) => string;
    renderOption?: (d: any, option?: any) => any;
    noOptionsLabel?: string | ((input: string) => string);
}
declare const ServerLookup: (props: Omit<AutocompleteProps, "renderOption"> & helper) => import('react').JSX.Element;
export { ServerLookup };
