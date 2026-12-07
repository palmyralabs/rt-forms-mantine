import { ActionIcon, Popover, TextInput } from '@mantine/core';
import { MonthPicker, MonthPickerInputProps } from '@mantine/dates';
import { FieldDecorator, getFieldHandler, IDateField, IFormFieldError, useFieldManager } from '@palmyralabs/rt-forms';
import dayjs from "dayjs";
import { Ref, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { FaRegCalendarAlt } from 'react-icons/fa';
import { DateUtils, getDefaultDatePattern } from './DateUtils';
import { IMonthInputDefinition } from './types';
import { getErrorAdornment, getFieldLabel, useErrorVariant } from './util';

function MantineMonthInput(
    props: Omit<IMonthInputDefinition, 'displayPattern'> &
        Omit<MonthPickerInputProps, 'defaultValue' | 'ref'> & { ref?: Ref<IDateField> }
) {
    const displayFormat: string = props.valueFormat || getDefaultDatePattern();
    // const type = props.type;

    const { parse, format, revert } = DateUtils(props);
    const fieldManager = useFieldManager(props.attribute, props, { format, parse });
    const { getError, getValue, setValue, mutateOptions, refreshError } = fieldManager;

    const error: IFormFieldError = getError();
    const value = getValue();
    const [inputValue, setInputValue] = useState('');

    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (value) {
            const formatted = dayjs(value).format(displayFormat);
            setInputValue(formatted);
        } else {
            setInputValue('');
        }
    }, [value]);

    useImperativeHandle(
        props.ref,
        () => {
            const handler = getFieldHandler(fieldManager);
            return {
                ...handler,
                focus() {
                    inputRef.current?.focus();
                },
                setCurrent() { },
            };
        },
        [fieldManager]
    );

    const { serverPattern, ...options } = fieldManager.getFieldProps();

    options.onChange = (d: any) => {
        if (props.readOnly) return;
        setValue(d ? dayjs(d) : undefined);
        // if (type === 'range') {
        //     setValue(d ? [dayjs(d[0]), dayjs(d[1])] : undefined);
        // } else {
        //     setValue(d ? dayjs(d) : undefined);
        // }

        props.onChange?.(d);
    };

    options.onBlur = (event: any) => {
        refreshError();
        props.onBlur?.(event);
    };

    const handleInput = (val: string) => {
        setInputValue(val);
        const parsed = dayjs(val, [displayFormat], false);
        if (parsed?.isValid()) {
            setValue(parsed.endOf('month'));
        } else if (val.trim() === '') {
            setValue(undefined);
        }
    };

    const dateValue = revert(value);
    const fieldIcon = props.rightSection ?? <FaRegCalendarAlt />;
    const rightNode = <ActionIcon variant="subtle">{fieldIcon}</ActionIcon>;
    const errorVariant = useErrorVariant(props);
    const errAdorn = getErrorAdornment(errorVariant, error, rightNode);

    return (
        <>
            {!mutateOptions.visible && (
                <FieldDecorator label={getFieldLabel(props)} customContainerClass={props.customContainerClass}
                    colspan={props.colspan} customFieldClass={props.customFieldClass} customLabelClass={props.customLabelClass}>
                    <Popover width={'auto'} position="bottom-start">
                        <Popover.Target>
                            <TextInput ref={inputRef}
                                value={inputValue}
                                onChange={(e) => handleInput(e.currentTarget.value)}
                                rightSection={errAdorn.rightSection}
                                error={errAdorn.error}
                                label={props.label} />
                        </Popover.Target>
                        <Popover.Dropdown>
                            <MonthPicker value={dateValue} {...options} />
                        </Popover.Dropdown>
                    </Popover>
                </FieldDecorator>
            )}
        </>
    );
}

export { MantineMonthInput };
