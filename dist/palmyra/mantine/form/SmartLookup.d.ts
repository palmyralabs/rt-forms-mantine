import { SelectProps } from '@mantine/core';
import { ISelectField } from '@palmyralabs/rt-forms';
import { ReactNode, Ref } from 'react';
import { ILookupSelectDefinition } from './types';
interface IAddFormParams {
    searchText: string;
    data: Record<string, any>;
    setData: (next: Record<string, any>) => void;
}
interface ISmartLookupProps {
    transformResult?: (response: any) => any[];
    renderAddForm?: (params: IAddFormParams) => ReactNode;
    allowAdd?: boolean | ((searchText: string) => boolean);
    multiple?: boolean;
    display?: 'inline' | 'popover' | 'modal';
    addLabel?: (searchText: string) => string;
    addTitle?: string | ((searchText: string) => string);
    createEndPoint?: string;
    getCreatePayload?: (data: any, searchText: string) => any;
    onSave?: (data: any, searchText: string) => Promise<any>;
    getCreatedRecord?: (response: any, data: any) => any;
    createLabel?: string;
    cancelLabel?: string;
    onSaveSuccess?: (record: any) => void;
    onSaveFailure?: (error: any) => void;
    onCreateSuccess?: (record: any) => void;
    onCreateError?: (error: any) => void;
}
declare function SmartLookup(props: ILookupSelectDefinition & ISmartLookupProps & Omit<SelectProps, 'ref' | 'data' | 'onChange'> & {
    ref?: Ref<ISelectField>;
    onChange?: (value: any, record?: any) => void;
}): import('react').JSX.Element;
export { SmartLookup };
export type { ISmartLookupProps, IAddFormParams };
