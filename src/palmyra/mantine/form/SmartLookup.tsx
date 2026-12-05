import { Autocomplete, AutocompleteProps } from "@mantine/core";
import { useEffect, useState } from "react";
import { FiPlus } from "react-icons/fi";

const ADD_VALUE = "__add__";

interface helper {
    onValueChange: (d: any, label: string) => void,
    getOptionKey: (d: any) => any,
    getOptionValue: (d: any) => any,
    getOptionLabel?: (d: any) => string,
    renderOption?: (d: any, option?: any) => any,
    noOptionsLabel?: string | ((input: string) => string);
    addText?: string,
    addLabel?: string,
    onAddClick?: (text: string) => void
}

const SmartLookup = (function SmartLookupInternal(props: Omit<AutocompleteProps, 'renderOption'> & helper) {
console.log(props.value,"props.value");

    const [displayValue, setDisplayValue] = useState<string>(props.value);
    const options = props.data || [];
    const {
        onValueChange, getOptionKey, getOptionValue, getOptionLabel, renderOption,
        addText, addLabel, onAddClick, noOptionsLabel, ...o
    } = props;

    useEffect(() => {
        setDisplayValue(props.value);
    }, [props.value]);

    const optLabel = (option: any) => getOptionLabel ? getOptionLabel(option) : (getOptionValue(option) + '');

    const isEmpty = !options || options.length === 0;
    const noDataText =
        typeof noOptionsLabel === 'function'
            ? noOptionsLabel(displayValue)
            : noOptionsLabel || '--No options available--';

    const recordMap: Record<string, any> = {};

    const hasExactMatch = !!addText && options.some((v: any) => optLabel(v) === addText);
    const showAdd = !!addText && !hasExactMatch;

    const addItem = showAdd
        ? [{ label: addLabel || `Add "${addText}"`, value: ADD_VALUE, disabled: false }]
        : [];

    const records = options.map((option: any) => {
        const value = getOptionKey(option) + '';
        recordMap[value] = option;
        return {
            label: optLabel(option),
            value,
            disabled: option?.disabled || false
        };
    });

    const data = isEmpty && !showAdd
        ? [{
            label: noDataText,
            value: '__empty__',
            inputValue: displayValue,
            disabled: renderOption ? false : true
        }]
        : [...records, ...addItem];

    const callbacks = {
        onChange: (label: any) => {
            if (showAdd && label === addItem[0].label) return;
            const d = options.find((v: any) => label == optLabel(v));
            setDisplayValue(label);
            if (d) {
                onValueChange(d, label);
            } else if (props.onChange) {
                props.onChange(label);
            }
        },
        onOptionSubmit: (val: string) => {
            if (val === ADD_VALUE && onAddClick) onAddClick(addText || '');
        }
    };

    const optionRenderer = (input: any) => {
        if (input.option.value === ADD_VALUE) {
            return (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 500 }}>
                    <FiPlus size={14} /> {input.option.label}
                </span>
            );
        }
        if (renderOption && recordMap[input.option.value])
            return renderOption(recordMap[input.option.value], input.option);
        return input.option.label;
    };

    return <Autocomplete
        {...o}
        filter={({ options }) => options}
        data={data}
        renderOption={optionRenderer}
        dropdownOpened={props.dropdownOpened}
        value={displayValue}
        {...callbacks}>
    </Autocomplete>
});

export { SmartLookup };
