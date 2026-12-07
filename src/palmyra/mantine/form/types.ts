import { DefaultQueryParams, IEndPoint, StoreOptions } from "@palmyralabs/palmyra-wire";
import { FieldOptions, IServerLookupOptions, numbers } from "@palmyralabs/rt-forms";

interface IFieldProps {
    size?: 'small' | 'medium' | 'large'
}

interface ITextFieldProps {
    variant?: 'standard' | 'outlined' | 'filled'
    fullWidth?: boolean,
    placeholder?: string
}

interface ILayoutOptions {
    customContainerClass?: string,
    customLabelClass?: string,
    customFieldClass?: string,
    colspan?: number,
    className?: string,
    fieldProps?: IFieldProps
}

interface TextViewAttributeDefinition {
    attribute: string,
    textAlign?: 'left' | 'right' | 'center',
    variant?: 'standard' | 'outlined' | 'filled',
    copyable?: boolean
}

interface MantineInputFieldOptions extends FieldOptions {
    label?: string,
    title?: string,
    attribute: string,
    description?: string,
    labelInfo?: string,
    errorVariant?: 'text' | 'tooltip'
}

type IRadioGroupOptions = Record<any, any> | Record<string, any> | { value: any, label: string }[];

type FlexDirection = 'column' | 'row'

interface ValueLabel {
    value: number,
    label: string
}

interface ITextFieldDefinition extends MantineInputFieldOptions, ILayoutOptions {

}

interface IPinInputDefinition extends MantineInputFieldOptions, ILayoutOptions {

}

interface IDatePickerDefinition extends MantineInputFieldOptions, ILayoutOptions, ITextFieldProps {
    serverPattern?: string,
    displayPattern?: string
}

interface IDateTimePickerDefinition extends IDatePickerDefinition, MantineInputFieldOptions, ILayoutOptions, ITextFieldProps {

}

interface IMonthInputDefinition extends MantineInputFieldOptions, ILayoutOptions, ITextFieldProps {
    serverPattern?: string,
    displayPattern?: string
}

interface IYearInputDefinition extends MantineInputFieldOptions, ILayoutOptions, ITextFieldProps {
    serverPattern?: string,
    displayPattern?: string
}

interface ICalendarDefinition extends MantineInputFieldOptions, ILayoutOptions, ITextFieldProps {
    serverPattern?: string
}

interface ILookupSelectDefinition extends MantineInputFieldOptions, ILayoutOptions, ITextFieldProps {
    endPoint: string,
    idAttribute?: string,
    labelAttribute?: string,
    queryAttribute?: string,
    searchable?: boolean,
    clearable?: boolean,
    disabled?: boolean,
    placeholder?: string,
    getOptionLabel?: (data: any) => string,
    renderOption?: (data: any, option: any) => any,
    fetchLimit?: number,
    nothingFoundMessage?: string
}

interface ILookupViewOptions extends MantineInputFieldOptions, ILayoutOptions, ITextFieldProps {
    lookupOptions?: {
        idAttribute: string;
        labelAttribute: string;
    };
}

interface IServerQueryOptions {
    queryOptions: {
        delay?: number,
        endPoint: IEndPoint;
        queryAttribute?: string;
        labelAttribute?: string;
        storeOptions?: StoreOptions;
    };
    fetchDefault?: number;
    pageSize?: numbers;
    defaultParams?: DefaultQueryParams;
}

interface IServerAutoCompleteDefinition extends MantineInputFieldOptions, ILayoutOptions, IServerQueryOptions, ITextFieldProps {
    renderOption?: (
        props: React.HTMLAttributes<HTMLLIElement> & { key: any },
        option: any,
        // state: AutocompleteRenderOptionState,
        ownerState: any,
    ) => React.ReactNode
}

interface IServerLookupDefinition extends MantineInputFieldOptions, ILayoutOptions, IServerLookupOptions, ITextFieldProps {
    displayAttribute?: string,
    defaultValue?: any,
    noOptionsLabel?: string | ((input: string) => string);
    multiple?: boolean,
    queryOptions: {
        delay?: number,
        endPoint: IEndPoint;
        queryAttribute?: string;
        labelAttribute?: string;
        idAttribute?: string;
        storeOptions?: StoreOptions;
    },
    onChange?: (value: string, d?: any) => void;
    getOptionLabel?: (data: any) => string,
    renderOption?: (data: any, option?: any) => any
}

interface ISelectDefinition extends MantineInputFieldOptions, ILayoutOptions {
    options?: Record<any, any> | Record<string, any>,
    multiple?: boolean
}

interface ISwitchDefinition extends MantineInputFieldOptions, ILayoutOptions {
    options?: Record<any, any> | Record<string, any>
}

interface IRadioGroupDefinition extends MantineInputFieldOptions, ILayoutOptions {
    options: IRadioGroupOptions
    flexDirection?: FlexDirection
}

interface IRadioDefinition extends MantineInputFieldOptions, ILayoutOptions {
}

interface ICheckBoxDefinition extends MantineInputFieldOptions, ILayoutOptions {
    icon?: any,
    checkedIcon?: any
}

interface ICheckBoxGroupDefinition extends MantineInputFieldOptions, ILayoutOptions {
    options: Record<any, any> | Record<string, any>
    flexDirection?: FlexDirection
}

interface ISliderDefinition extends MantineInputFieldOptions, ILayoutOptions {
    labelName?: number
}

interface IRatingDefinition extends MantineInputFieldOptions, ILayoutOptions {
    variant?: 'standard' | 'outlined' | 'filled'
}

interface IServerCheckboxDefinition extends MantineInputFieldOptions, ILayoutOptions, IServerLookupOptions {
    hideSelectAll?: boolean,
    showSelectedOnly?: boolean,
    flexDirection?: FlexDirection
}

// interface IMultiSelectDefinition extends ISelectDefinition, Omit<IServerLookupDefinition, 'queryOptions'> {
//     queryOptions?: {
//         endPoint: IEndPoint;
//         queryAttribute?: string;
//         labelAttribute?: string;
//         idAttribute?: string;
//         storeOptions?: StoreOptions;
//     };
// }

interface IEventListeners {
    onBlur: (data: any) => void,
    onFocus: (data: any) => void,
    onValueChange: (data: any) => void,
    onSearch?: (searchKey: string, limt?: number, offset?: number) => void
}

export type {
    ITextFieldDefinition, ISelectDefinition, IDatePickerDefinition, IServerLookupDefinition,
    ISwitchDefinition, IRadioGroupDefinition, ICheckBoxDefinition, ICheckBoxGroupDefinition,
    ISliderDefinition, IServerCheckboxDefinition, IRatingDefinition, IDateTimePickerDefinition,
    IRadioDefinition, ICalendarDefinition, ILookupViewOptions, IServerAutoCompleteDefinition,
    IPinInputDefinition, IMonthInputDefinition, IYearInputDefinition, ILookupSelectDefinition
}

export type { MantineInputFieldOptions, IEventListeners, ValueLabel, TextViewAttributeDefinition }