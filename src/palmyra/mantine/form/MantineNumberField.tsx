import { NumberInput, NumberInputProps } from '@mantine/core';
import { FieldDecorator, getFieldHandler, IFormFieldError, ITextField, useFieldManager } from '@palmyralabs/rt-forms';
import { Ref, useImperativeHandle, useRef } from 'react';
import { ITextFieldDefinition } from './types';
import { getErrorAdornment, getFieldLabel, useErrorVariant } from './util';

function MantineNumberField(props: ITextFieldDefinition & Omit<NumberInputProps, 'ref'> & { ref?: Ref<ITextField> }) {
    const fieldManager = useFieldManager(props.attribute, props);
    const { getError, getValue, setValue, mutateOptions, refreshError } = fieldManager;
    const error: IFormFieldError = getError();
    const inputRef: any = useRef(null);
    const variant = props.variant || 'default';
    var value = getValue();

    useImperativeHandle(props.ref, () => {
        const handler = getFieldHandler(fieldManager)
        return {
            ...handler,
            focus() {
                inputRef.current.focus();
            }
        };
    }, [fieldManager]);

    var options = fieldManager.getFieldProps();

    options.onChange = (event: any) => {
        if (!props.readOnly) {
            setValue(event);
            if (props.onChange)
                props.onChange(event);
        }
    }
    options.onBlur = (event: any) => {
        refreshError;
        if (props.onBlur) {
            props.onBlur(event);
            refreshError
        }
    }

    const errorVariant = useErrorVariant(props);
    const errAdorn = getErrorAdornment(errorVariant, error, options.rightSection);

    return (<>{!mutateOptions.visible &&
        <FieldDecorator label={getFieldLabel(props)} customContainerClass={props.customContainerClass}
            colspan={props.colspan} customFieldClass={props.customFieldClass} customLabelClass={props.customLabelClass}>
            <NumberInput
                defaultValue={props.defaultValue}
                label={props.label}
                variant={variant}
                ref={inputRef}
                {...options}
                placeholder={props.placeholder}
                value={value}
                error={errAdorn.error}
                rightSection={errAdorn.rightSection}
            />
        </FieldDecorator>}
    </>
    );
}

export { MantineNumberField };
