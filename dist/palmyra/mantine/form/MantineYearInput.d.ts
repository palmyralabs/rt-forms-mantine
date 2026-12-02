import { YearPickerInputProps } from '@mantine/dates';
import { IDateField } from '@palmyralabs/rt-forms';
import { Ref } from 'react';
import { IYearInputDefinition } from './types';
declare function MantineYearInput(props: Omit<IYearInputDefinition, 'displayPattern'> & Omit<YearPickerInputProps, 'defaultValue' | 'ref'> & {
    ref?: Ref<IDateField>;
}): import('react').JSX.Element;
export { MantineYearInput };
