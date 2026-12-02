import { PasswordInputProps } from '@mantine/core';
import { ITextField } from '@palmyralabs/rt-forms';
import { Ref } from 'react';
import { ITextFieldDefinition } from './types';
interface IStrengthRule {
    re: RegExp;
    label: string;
}
interface IPasswordExtra {
    showStrength?: boolean;
    showRequirements?: boolean;
    strengthRules?: IStrengthRule[];
    capsLockWarning?: boolean;
    withConfirm?: boolean;
    confirmLabel?: string;
    confirmPlaceholder?: string;
    onConfirmChange?: (match: boolean) => void;
}
declare function MantinePasswordField(props: ITextFieldDefinition & IPasswordExtra & Omit<PasswordInputProps, 'ref'> & {
    ref?: Ref<ITextField>;
}): import('react').JSX.Element;
export { MantinePasswordField };
export type { IPasswordExtra, IStrengthRule };
