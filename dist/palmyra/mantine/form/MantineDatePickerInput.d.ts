import { DatePickerInputProps } from '@mantine/dates';
import { IDateField } from '@palmyralabs/rt-forms';
import { Ref } from 'react';
import { IDatePickerDefinition } from './types';
declare function MantineDatePickerInput(props: Omit<IDatePickerDefinition, 'displayPattern'> & Omit<DatePickerInputProps, 'defaultValue' | 'ref'> & {
    ref?: Ref<IDateField>;
}): import('react').JSX.Element;
export { MantineDatePickerInput };
