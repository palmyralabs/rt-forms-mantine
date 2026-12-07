import { ComboboxItem, MultiSelect, MultiSelectProps, Select, SelectProps } from '@mantine/core';
import { FieldDecorator, getFieldHandler, IFormFieldError, ISelectField, useFieldManager } from '@palmyralabs/rt-forms';
import { Ref, useImperativeHandle, useRef } from 'react';
import { IoMdArrowDropdown } from 'react-icons/io';
import { ISelectDefinition } from './types';
import { getFieldLabel, keyToString } from './util';

function MantineSelect(props: ISelectDefinition & Omit<SelectProps & MultiSelectProps, 'ref'> & { ref?: Ref<ISelectField> }) {
    const multiple = !!props.multiple;
    const fieldManager = useFieldManager(props.attribute, props);
    const { getError, getValue, setValue, mutateOptions, refreshError } = fieldManager;
    const error: IFormFieldError = getError();
    const inputRef: any = useRef(null);
    const variant = props.variant || 'default';

    var value = getValue();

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

    if (multiple) {
        options.onChange = (v: any) => {
            if (!props.readOnly) {
                setValue(v);
                if (props.onChange)
                    props.onChange(v);
            }
        }
    } else {
        options.onChange = (e: any, option: ComboboxItem) => {
            if (!props.readOnly) {
                if (option)
                    setValue(option.value);
                else
                    setValue(null);
                if (props.onChange)
                    props.onChange(e, option);
            }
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
            value: keyToString(key)
        }
        return sOptions;
    })

    if (multiple) {
        const mValue = Array.isArray(value) ? value : (value !== null && value !== undefined && value !== '' ? [value] : []);
        return (<>{!mutateOptions.visible &&
            <FieldDecorator label={getFieldLabel(props)} customContainerClass={props.customContainerClass} colspan={props.colspan}
                customFieldClass={props.customFieldClass} customLabelClass={props.customLabelClass}>
                <MultiSelect
                    data={sData}
                    value={mValue}
                    {...options}
                    variant={variant}
                    error={error.message}
                />
            </FieldDecorator>}
        </>
        );
    }

    const hasValue = value !== null && value !== undefined && value !== '';
    const clearable = !!props.clearable && hasValue && !props.readOnly && !props.disabled;

    const rightSectionIcon = clearable ? undefined
        : (props.rightSection ? props.rightSection : <IoMdArrowDropdown />);

    return (<>{!mutateOptions.visible &&
        <FieldDecorator label={getFieldLabel(props)} customContainerClass={props.customContainerClass} colspan={props.colspan}
            customFieldClass={props.customFieldClass} customLabelClass={props.customLabelClass}>
            <Select
                data={sData}
                value={keyToString(value)}
                {...options}
                variant={variant}
                error={error.message}
                clearable={clearable}
                rightSection={rightSectionIcon}
            />
        </FieldDecorator>}
    </>
    );
}

export { MantineSelect };
