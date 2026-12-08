import { AutocompleteProps, Button, CloseButton, Group, Modal, Paper, Popover, Text } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import {
    FieldDecorator,
    getFieldHandler,
    IFormFieldError,
    IServerLookupField,
    StoreFactoryContext,
    useServerLookupFieldManager,
} from "@palmyralabs/rt-forms";
import { delayGenerator } from "@palmyralabs/ts-utils";
import { Ref, useContext, useEffect, useImperativeHandle, useRef, useState } from "react";
import { IoMdArrowDropdown } from "react-icons/io";
import { RxCross2 } from "react-icons/rx";
import { ISmartLookupDefinition } from "./smartLookupTypes";
import { getErrorAdornment, getFieldLabel, useErrorVariant } from "./util";
import { SmartLookup } from "./SmartLookup";

const SMART_LOOKUP_OMIT = [
    'renderAddForm', 'allowAdd', 'display', 'addLabel', 'addTitle', 'createEndPoint',
    'getCreatePayload', 'onSave', 'getCreatedRecord', 'createLabel', 'cancelLabel',
    'onSaveSuccess', 'onSaveFailure', 'onCreateSuccess', 'onCreateError', 'transformResult',
    'labelInfo', 'getOptionLabel', 'getOptionValue', 'getOptionKey', 'renderOption',
    'noOptionsLabel', 'queryOptions', 'lookupOptions', 'fetchDefault', 'defaultParams',
    'initParams', 'colspan', 'customContainerClass', 'customFieldClass', 'customLabelClass',
    'customLabel'
];

function MantineSmartLookup(
    props: ISmartLookupDefinition &
        Omit<AutocompleteProps, "defaultValue" | "ref" | "onChange"> & {
            ref?: Ref<IServerLookupField>;
        },
) {
    const delay = delayGenerator(props.queryOptions.delay || 200);
    const inputRef: any = useRef(null);
    const fieldManager = useServerLookupFieldManager(props.attribute, props);
    const {
        getError, getValue, setValue, options, getFieldProps, setSearchText,
        refreshOptions, getOptionValue, getOptionKey, refreshError,
    } = fieldManager;
    const error: IFormFieldError = getError();

    const idAttribute = props.queryOptions.idAttribute || (props.lookupOptions as any)?.idAttribute || "id";
    const labelAttribute = props.queryOptions.labelAttribute || (props.lookupOptions as any)?.labelAttribute || "name";
    const display = props.display || "inline";

    const [iconClick, setIconClick] = useState<any>(false);
    const [dropdownOpened, { open, close }] = useDisclosure(false);

    const [typed, setTyped] = useState("");
    const [addOpen, setAddOpen] = useState(false);
    const [formData, setFormData] = useState<Record<string, any>>({});
    const [creating, setCreating] = useState(false);

    const value = getValue();

    const label = value
        ? props.getOptionLabel ? props.getOptionLabel(value) : getOptionValue(value)
        : "";

    useEffect(() => {
        setTyped(label || "");
    }, [label]);

    const storeFactory: any = useContext(StoreFactoryContext);

    const parseRows = (res: any): any[] =>
        props.transformResult
            ? props.transformResult(res) || []
            : Array.isArray(res) ? res : res?.result || [];

    const resolvedIdRef = useRef<any>(undefined);
    useEffect(() => {
        if (value == null || value === "") return;
        if (typeof value === "object") return;
        if (resolvedIdRef.current === value) return;
        resolvedIdRef.current = value;
        try {
            const store: any = storeFactory?.getLookupStore?.({}, props.queryOptions.endPoint, idAttribute);
            if (!store?.query) return;
            store.query({ filter: { [idAttribute]: value } })
                .then((res: any) => {
                    const rec = parseRows(res)?.[0];
                    if (rec && typeof rec === "object") setValue(rec);
                })
                .catch(() => { });
        } catch (e) {
            console.error("Error resolving lookup value", e);
        }
    }, [value]);

    const handleToggleDropdown = () => {
        setIconClick(true);
        if (!dropdownOpened) {
            open();
            delay(refreshOptions);
        } else close();
    };

    useImperativeHandle(
        props.ref,
        () => {
            const handler = getFieldHandler(fieldManager);
            return { ...handler, focus() { inputRef.current?.focus(); } };
        },
        [fieldManager],
    );

    const addEnabled = props.allowAdd !== false && !!props.renderAddForm;
    const canAddNow = addEnabled && !!typed && typed !== label &&
        (typeof props.allowAdd === "function" ? props.allowAdd(typed) : true);

    const title = typeof props.addTitle === "function"
        ? props.addTitle(typed) : props.addTitle || "Create new";

    const openAdd = (text: string) => {
        setFormData({ [labelAttribute]: text });
        setAddOpen(true);
        close();
    };

    const closeAdd = () => {
        setAddOpen(false);
        setCreating(false);
        setFormData({});
    };

    const applyCreated = (record: any) => {
        setValue(record);
        const l = props.getOptionLabel ? props.getOptionLabel(record) : getOptionValue(record);
        setTyped(l);
        props.onChange && props.onChange(l, record);
        props.onCreateSuccess && props.onCreateSuccess(record);
        props.onSaveSuccess && props.onSaveSuccess(record);
        closeAdd();
    };

    const handleCreateError = (e: any) => {
        setCreating(false);
        props.onCreateError && props.onCreateError(e);
        props.onSaveFailure && props.onSaveFailure(e);
    };

    const onCreate = () => {
        const payload = props.getCreatePayload ? props.getCreatePayload(formData, typed) : formData;
        const createEndPoint: any = props.createEndPoint || props.queryOptions.endPoint;

        let savePromise: Promise<any> | null = null;
        try {
            if (props.onSave) {
                savePromise = Promise.resolve(props.onSave(payload, typed));
            } else if (createEndPoint && storeFactory?.getFormStore) {
                const store: any = storeFactory.getFormStore({}, createEndPoint, idAttribute);
                savePromise = Promise.resolve(store.post(payload));
            }
        } catch (e) { return handleCreateError(e); }
        if (!savePromise) return;

        setCreating(true);
        savePromise
            .then((res: any) => {
                let record: any;
                if (props.getCreatedRecord) {
                    record = props.getCreatedRecord(res, payload);
                } else {
                    const created = res && typeof res === "object" ? res.result || res.data || res : { [idAttribute]: res };
                    record = { ...payload, ...created };
                }
                applyCreated(record);
            })
            .catch(handleCreateError);
    };

    const callbacks = {
        onValueChange: (d: any, l: string) => {
            setValue(d);
            setTyped(l);
            props.onChange && props.onChange(l, d);
            close();
        },
        onChange: (l: string) => {
            setTyped(l || "");
            delay(setSearchText, l);
            props.onChange && props.onChange(l);
        },
        onDropdownOpen: () => {
            if (!iconClick) open();
            setIconClick(false);
            delay(refreshOptions);
        },
        onDropdownClose: () => {
            if (!iconClick) close();
            setIconClick(false);
        },
        onBlur: (e: any) => {
            refreshError();
            props.onBlur && props.onBlur(e);
        },
    };

    const handleClearValue = () => {
        setValue(null);
        setTyped("");
        setSearchText?.("");
        props.onChange && props.onChange("", null);
    };

    const readOnly = props.readOnly;
    const disabled = props.disabled;

    const clearable = props.clearable !== false;
    const hasContent = clearable && (value || typed) && !readOnly && !disabled;
    const rightSectionIcon = hasContent ? (
        <RxCross2 onMouseDown={(e) => { e.preventDefault(); handleClearValue(); }} style={{ cursor: "pointer" }} />
    ) : (
        <IoMdArrowDropdown onClick={handleToggleDropdown} style={{ cursor: "pointer" }} />
    );

    const errorVariant = useErrorVariant(props);
    const errAdorn = getErrorAdornment(errorVariant, error, rightSectionIcon);

    const cleanFieldProps = () => {
        const fp: any = { ...getFieldProps() };
        SMART_LOOKUP_OMIT.forEach((k) => delete fp[k]);
        return fp;
    };

    const lookupEl = (
        <SmartLookup
            readOnly={props.readOnly}
            rightSection={errAdorn.rightSection}
            {...cleanFieldProps()}
            value={typed}
            getOptionKey={getOptionKey}
            getOptionValue={getOptionValue}
            getOptionLabel={props.getOptionLabel}
            renderOption={props.renderOption}
            noOptionsLabel={props.noOptionsLabel}
            data={options}
            dropdownOpened={dropdownOpened}
            label={props.label}
            error={errAdorn.error}
            addText={canAddNow ? typed : undefined}
            addLabel={canAddNow && props.addLabel ? props.addLabel(typed) : undefined}
            onAddClick={openAdd}
            {...callbacks}
        />
    );

    const formHeader = (
        <Group justify="space-between" align="center" wrap="nowrap" mb="xs">
            <Text size="sm" fw={600}>{title}</Text>
            <CloseButton size="sm" aria-label="Close" onClick={closeAdd} />
        </Group>
    );

    const formInner = (
        <>
            {props.renderAddForm && props.renderAddForm({ searchText: typed, data: formData, setData: setFormData })}
            <Group justify="flex-end" gap="xs" mt="sm">
                <Button variant="default" size="xs" onClick={closeAdd}>{props.cancelLabel || "Cancel"}</Button>
                <Button size="xs" loading={creating} onClick={onCreate}>{props.createLabel || "Create"}</Button>
            </Group>
        </>
    );

    return (
        <FieldDecorator
            label={getFieldLabel(props)}
            customContainerClass={props.customContainerClass}
            colspan={props.colspan}
            customFieldClass={props.customFieldClass}
            customLabelClass={props.customLabelClass}
        >
            {display === "popover" && addEnabled ? (
                <Popover opened={addOpen} onClose={closeAdd} position="bottom-start" width="target"
                    withinPortal shadow="md" trapFocus>
                    <Popover.Target><div>{lookupEl}</div></Popover.Target>
                    <Popover.Dropdown>{formHeader}{formInner}</Popover.Dropdown>
                </Popover>
            ) : lookupEl}

            {display === "inline" && addEnabled && addOpen && (
                <Paper withBorder radius="sm" p="sm" mt={6} shadow="xs" className="py-smartlookup-addform">
                    {formHeader}{formInner}
                </Paper>
            )}

            {display === "modal" && addEnabled && (
                <Modal opened={addOpen} onClose={closeAdd} title={title} centered>
                    {formInner}
                </Modal>
            )}
        </FieldDecorator>
    );
}

export { MantineSmartLookup };
