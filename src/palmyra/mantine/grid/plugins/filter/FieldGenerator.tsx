import { FieldRequest, useFieldGenrator, ColumnFieldOptions } from "@palmyralabs/rt-forms";
import {
    MantineCheckBox, MantineDateInput, MantineDatePickerInput, MantineDateTimePicker, MantineMultiSelect, MantineNumberField,
    MantinePasswordField, MantineRadioGroup, MantineRangeSlider, MantineRating, MantineSelect, MantineServerAutoComplete,
    MantineServerLookup, MantineSlider, MantineSwitch, MantineTextArea, MantineTextField
} from "../../../form";

const MantineDateRangeInput = (p: any) => <MantineDatePickerInput {...p} type="range" />;

const getField = (fieldDef: ColumnFieldOptions, title?: any) => {
    const { type } = fieldDef;
    const props: FieldRequest = { fieldDef, title };

    const gen = useFieldGenrator();
    const getInvalidField = gen.getInvalidField;
    const getReactField = (p: FieldRequest, Input: any) => gen.getReactField(p, Input);

    switch (type) {
        case 'string':
            return getReactField(props, MantineTextField);
        case 'radio':
            return getReactField(props, MantineRadioGroup);
        case 'select':
            return getReactField(props, MantineSelect);
        case 'date':
            return getReactField(props, MantineDateInput);
        case 'datetime':
            return getReactField(props, MantineDateTimePicker);
        case 'multiSelect':
            return getReactField(props, MantineMultiSelect);
        case 'checkbox':
            return getReactField(props, MantineCheckBox);
        case 'serverlookup':
            return getReactField(props, MantineServerLookup);
        case 'autoComplete':
            return getReactField(props, MantineServerAutoComplete);
        case 'textarea':
            return getReactField(props, MantineTextArea);
        case 'switch':
        case 'iosswitch':
            return getReactField(props, MantineSwitch);
        case 'password':
            return getReactField(props, MantinePasswordField);
        case 'rating':
            return getReactField(props, MantineRating);
        case 'slider':
            return getReactField(props, MantineSlider);
        case 'sliderRange':
            return getReactField(props, MantineRangeSlider);
        case 'float':
        case 'number':
        case 'numbersOnly':
        case 'integer':
            return getReactField(props, MantineNumberField);
        case 'dateRange':
            return getReactField(props, MantineDateRangeInput);
        default:
            return getInvalidField(props);
    }
};

export default getField;
