import { MultiSelectProps, SelectProps } from '@mantine/core';
import { ISelectField } from '@palmyralabs/rt-forms';
import { Ref } from 'react';
import { ISelectDefinition } from './types';
declare function MantineSelect(props: ISelectDefinition & Omit<SelectProps & MultiSelectProps, 'ref'> & {
    ref?: Ref<ISelectField>;
}): import('react').JSX.Element;
export { MantineSelect };
