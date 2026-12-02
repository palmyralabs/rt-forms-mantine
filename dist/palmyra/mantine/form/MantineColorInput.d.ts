import { ColorInputProps } from '@mantine/core';
import { ITextField } from '@palmyralabs/rt-forms';
import { Ref } from 'react';
import { ITextFieldDefinition } from './types';
declare function MantineColorInput(props: ITextFieldDefinition & Omit<ColorInputProps, 'ref'> & {
    ref?: Ref<ITextField>;
}): import('react').JSX.Element;
export { MantineColorInput };
