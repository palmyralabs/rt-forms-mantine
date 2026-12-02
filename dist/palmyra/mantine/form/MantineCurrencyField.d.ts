import { NumberInputProps } from '@mantine/core';
import { ITextField } from '@palmyralabs/rt-forms';
import { Ref } from 'react';
import { ITextFieldDefinition } from './types';
type CurrencyCode = 'INR' | 'USD' | 'EUR' | 'GBP' | 'JPY' | 'CNY' | 'AED' | 'SGD';
interface ICurrencyExtra {
    currency?: CurrencyCode | (string & {});
    symbol?: string;
    decimals?: number;
    locale?: string;
}
declare function MantineCurrencyField(props: ITextFieldDefinition & ICurrencyExtra & Omit<NumberInputProps, 'ref'> & {
    ref?: Ref<ITextField>;
}): import('react').JSX.Element;
export { MantineCurrencyField };
export type { ICurrencyExtra, CurrencyCode };
