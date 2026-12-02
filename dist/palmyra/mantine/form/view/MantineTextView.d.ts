import { ITextField } from '@palmyralabs/rt-forms';
import { Ref } from 'react';
import { ITextFieldDefinition } from '../types';
interface TextViewAttributeDefinition {
    textAlign?: 'left' | 'right' | 'center';
    variant?: 'standard' | 'outlined' | 'filled';
    viewType?: 'preformatted' | 'normal';
    copyable?: boolean;
}
declare function MantineTextView(props: ITextFieldDefinition & TextViewAttributeDefinition & {
    ref?: Ref<ITextField>;
}): import('react').JSX.Element;
export { MantineTextView };
