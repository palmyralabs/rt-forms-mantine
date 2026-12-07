import { TextInput, TextInputProps } from '@mantine/core';
import { FieldDecorator, getFieldHandler, IFormFieldError, ITextField, useFieldManager } from '@palmyralabs/rt-forms';
import { Ref, useImperativeHandle, useRef } from 'react';
import { ITextFieldDefinition } from './types';
import { getErrorAdornment, getFieldLabel, getLabelNode, useErrorVariant } from './util';

function MantineTextField(props: ITextFieldDefinition & Omit<TextInputProps, 'ref'> & { ref?: Ref<ITextField> }) {
    const fieldManager = useFieldManager(props.attribute, props);
    const { getError, getValue, setValue, mutateOptions, refreshError } = fieldManager;
    const error: IFormFieldError = getError();
    const inputRef: any = useRef(null);
    const variant = props.variant || 'default';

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
            setValue(event.target.value);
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
    delete options.labelInfo;
    const value = getValue();
    const errorVariant = useErrorVariant(props);
    const errAdorn = getErrorAdornment(errorVariant, error, options.rightSection);

    return (<>{!mutateOptions.visible &&
        <FieldDecorator label={getFieldLabel(props)} customContainerClass={props.customContainerClass}
            colspan={props.colspan} customFieldClass={props.customFieldClass} customLabelClass={props.customLabelClass}>
            <TextInput
                variant={variant}
                ref={inputRef}
                {...options}
                label={getLabelNode(props)}
                description={props.description}
                value={value}
                placeholder={props.placeholder}
                error={errAdorn.error}
                rightSection={errAdorn.rightSection}
            />
        </FieldDecorator>}
    </>
    );
}

export { MantineTextField };
