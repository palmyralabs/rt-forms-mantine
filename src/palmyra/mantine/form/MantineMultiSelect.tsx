import { MultiSelect, MultiSelectProps } from '@mantine/core';
import { FieldDecorator, getFieldHandler, IFormFieldError, ISelectField, useFieldManager } from '@palmyralabs/rt-forms';
import { Ref, useImperativeHandle, useRef } from 'react';
import { ISelectDefinition } from './types';
import { getErrorAdornment, getFieldLabel, useErrorVariant } from './util';

function MantineMultiSelect(props: ISelectDefinition & Omit<MultiSelectProps, 'ref'> & { ref?: Ref<ISelectField> }) {

    const parse = (rawData: any) => {
        if (rawData)
            return rawData;
        return [];
    };
    const format = (v: any) => {
        return v;
    };

    const fieldManager = useFieldManager(props.attribute, props, {format, parse});
    const { getError, getValue, setValue, mutateOptions, refreshError } = fieldManager;
    const error: IFormFieldError = getError();
    const inputRef: any = useRef(null);
    const variant = props.variant || 'default';

    useImperativeHandle(props.ref, () => {
        const handler = getFieldHandler(fieldManager);
        return {
            ...handler,
            focus() {
                if (inputRef)
                    inputRef.current.focus();
            },
            setOptions(d: any) {
            },
            getOptions() {
            }
        };
    }, [fieldManager]);

    var options = fieldManager.getFieldProps();

    if (props.readOnly) {
        options.inputProps = { readOnly: true };
    }

    options.onChange = (e: any) => {
        if (!props.readOnly) {
            setValue(e);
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

    const optionData = options.options || {};
    const sData = Object.keys(optionData).map((key, index) => {
        var sOptions = {
            label: optionData[key],
            value: key
        }
        return sOptions;
    })

    const errorVariant = useErrorVariant(props);
    const errAdorn = getErrorAdornment(errorVariant, error, options.rightSection);

    return (<>{!mutateOptions.visible &&
        <FieldDecorator label={getFieldLabel(props)} customContainerClass={props.customContainerClass} colspan={props.colspan}
            customFieldClass={props.customFieldClass} customLabelClass={props.customLabelClass}>
            <MultiSelect
                defaultValue={props?.defaultValue}
                data={sData}
                value={getValue()}
                {...options}
                variant={variant}
                error={errAdorn.error}
                rightSection={errAdorn.rightSection}
            />
        </FieldDecorator>}
    </>
    );
}

export { MantineMultiSelect };
