import { SelectProps } from '@mantine/core';
import { ISelectField } from '@palmyralabs/rt-forms';
import { Ref } from 'react';
import { ILookupSelectDefinition } from './types';
declare function LookupSelect(props: ILookupSelectDefinition & Omit<SelectProps, 'ref' | 'data' | 'onChange'> & {
    ref?: Ref<ISelectField>;
    onChange?: (value: string | null, record?: any) => void;
}): import('react').JSX.Element;
export { LookupSelect };
