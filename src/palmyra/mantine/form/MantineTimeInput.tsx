import { TimeInput, TimeInputProps } from '@mantine/dates';
import { FieldDecorator, getFieldHandler, IDateField, IFormFieldError, useFieldManager } from '@palmyralabs/rt-forms';
import { Ref, useImperativeHandle, useRef } from 'react';
import { IDatePickerDefinition } from './types';
import { getErrorAdornment, getFieldLabel, useErrorVariant } from './util';

function MantineTimeInput(
    props: Omit<IDatePickerDefinition, 'displayPattern'> & Omit<TimeInputProps, 'ref'> & { ref?: Ref<IDateField> }) {

    const fieldManager = useFieldManager(props.attribute, props);

    const { getError, getValue, setValue, mutateOptions, refreshError } = fieldManager;
    const error: IFormFieldError = getError();

    const inputRef: any = useRef(null);
    const value = getValue();

    useImperativeHandle(props.ref, () => {
        const handler = getFieldHandler(fieldManager)
        return {
            ...handler,
            focus() {
                inputRef.current.focus();
            },
            setCurrent() {

            },
        };
    }, [fieldManager]);

    var { serverPattern, ...options } = fieldManager.getFieldProps();

    options.onChange = (e: any) => {
        if (!props.readOnly) {
            setValue(e.target.value);
            if (props.onChange)
                props.onChange(e);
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
            <TimeInput
                {...options}
                value={value}
                type={props.type}
                error={errAdorn.error}
                rightSection={errAdorn.rightSection}
            />
        </FieldDecorator>}
    </>
    );
}

export { MantineTimeInput };
