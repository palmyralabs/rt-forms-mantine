import { ReactNode } from 'react';
import { MantineInputFieldOptions } from './types';
declare const getLabelNode: (props: any) => ReactNode;
declare const getFieldLabel: (props: MantineInputFieldOptions) => string | import('react').JSX.Element;
declare const keyToString: (v: any) => any;
interface IErrorAdornment {
    error: any;
    rightSection?: ReactNode;
}
declare const useErrorVariant: (props: any) => "text" | "tooltip" | undefined;
declare const getErrorAdornment: (errorVariant: "text" | "tooltip" | undefined, error: any, rightSection?: ReactNode) => IErrorAdornment;
export { getFieldLabel, getLabelNode, keyToString, getErrorAdornment, useErrorVariant };
