import { Group, ThemeIcon, Tooltip } from "@mantine/core";
import { ReactNode, useContext } from "react";
import { FiAlertCircle, FiInfo } from "react-icons/fi";
import { FormManagerContext } from "@palmyralabs/rt-forms";
import { MantineInputFieldOptions } from "./types";
import "./FieldLabel.css";

const getLabelNode = (props: any): ReactNode => {
    const label = props.label;
    if (label == null || !props.labelInfo) return label;
    return (
        <Group gap={4} wrap="nowrap" component="span" display="inline-flex">
            <span>{label}</span>
            <Tooltip label={props.labelInfo} multiline w={220} withArrow zIndex={10000}
                events={{ hover: true, focus: true, touch: true }}>
                <ThemeIcon size={14} radius="xl" variant="light" color="gray" className="py-field-info-icon">
                    <FiInfo size={10} />
                </ThemeIcon>
            </Tooltip>
        </Group>
    );
};

const getFieldLabel = (props: MantineInputFieldOptions) => {
    if (props.required && props.title)
        return (
            <>
                <div style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                    {props.title}
                    <span style={{ color: 'red' }}>*</span>
                </div>
            </>
        );
    else
        return props.title;
}

const keyToString = (v: any) => {
    if (typeof (v) == 'number') {
        return v + ''
    }
    return v
}

interface IErrorAdornment {
    error: any,
    rightSection?: ReactNode
}

const useErrorVariant = (props: any): 'text' | 'tooltip' | undefined => {
    const formManager = useContext(FormManagerContext);
    return props?.errorVariant ?? formManager?.errorVariant;
}

const getErrorAdornment = (errorVariant: 'text' | 'tooltip' | undefined, error: any, rightSection?: ReactNode): IErrorAdornment => {
    const message = error?.message;
    if (errorVariant !== 'tooltip')
        return { error: message, rightSection };

    if (!message)
        return { error: false, rightSection };

    const errorIcon = (
        <Tooltip label={message} multiline w={220} withArrow zIndex={10000}
            events={{ hover: true, focus: true, touch: true }}>
            <ThemeIcon size={18} radius="xl" variant="light" color="red" className="py-field-error-icon">
                <FiAlertCircle size={12} />
            </ThemeIcon>
        </Tooltip>
    );

    const combined = rightSection
        ? (
            <Group gap={4} wrap="nowrap" component="span" display="inline-flex">
                {errorIcon}
                {rightSection}
            </Group>
        )
        : errorIcon;

    return { error: true, rightSection: combined };
}

export { getFieldLabel, getLabelNode, keyToString, getErrorAdornment, useErrorVariant }