import { TextareaProps } from '@mantine/core';
import { ITextField } from '@palmyralabs/rt-forms';
import { Ref } from 'react';
import { ITextFieldDefinition } from './types';
declare function MantineTextArea(props: ITextFieldDefinition & Omit<TextareaProps, 'ref'> & {
    ref?: Ref<ITextField>;
    showCount?: boolean;
}): import('react').JSX.Element;
export { MantineTextArea };
