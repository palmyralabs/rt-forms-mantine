import { AutocompleteProps } from "@mantine/core";
import { FieldDecorator, getFieldHandler, IFormFieldError, IServerLookupField, useServerAutoComplete } from '@palmyralabs/rt-forms';
import { delayGenerator } from "@palmyralabs/ts-utils";
import { Ref, useImperativeHandle, useRef } from "react";
import { IoMdArrowDropdown } from "react-icons/io";
import { MantineAutoComplete } from "./internal/MantineAutoComplete";
import { IServerAutoCompleteDefinition } from "./types";
import { getErrorAdornment, getFieldLabel, useErrorVariant } from "./util";

function MantineServerAutoComplete(
    props: IServerAutoCompleteDefinition & Omit<AutocompleteProps, 'ref'> & { onChange?: (value: string, data?: any) => void; ref?: Ref<IServerLookupField> }) {
    const delay = delayGenerator(props.queryOptions.delay || 250);
    const inputRef: any = useRef(null);
    const fieldManager = useServerAutoComplete(props.attribute, props);
    const { getError, getValue, setValue, options, getFieldProps, setSearchText,
        refreshOptions, getOptionValue } = fieldManager;
    const error: IFormFieldError = getError();

    const value = getValue();
    const label = value ? value : '';

    useImperativeHandle(props.ref, () => {
        const handler = getFieldHandler(fieldManager)
        return {
            ...handler,
            focus() {
                inputRef.current.focus();
            }
        };
    }, [fieldManager]);

    const callbacks = {
        onValueChange: (d: any, label: string) => {
            setValue(label);
            props.onChange && props.onChange(label, d)
        },
        onChange: (label: string) => {
            delay(setSearchText, label);
            setValue(label);
            props.onChange && props.onChange(label)
        },
        onDropdownOpen: () => {
            delay(refreshOptions)
        },
        onDropdownClose: () => {
        }
    }


    const errorVariant = useErrorVariant(props);
    const errAdorn = getErrorAdornment(errorVariant, error, <IoMdArrowDropdown />);

    return <><FieldDecorator label={getFieldLabel(props)} customContainerClass={props.customContainerClass} colspan={props.colspan}
        customFieldClass={props.customFieldClass} customLabelClass={props.customLabelClass}>
        <MantineAutoComplete
            readOnly={props.readOnly}
            {...getFieldProps()}
            value={label}
            rightSection={errAdorn.rightSection}
            data={options}
            getOptionValue={getOptionValue}
            label={props.label}
            error={errAdorn.error}
            {...callbacks}>
        </MantineAutoComplete>
    </FieldDecorator>
    </>
}

export { MantineServerAutoComplete };
