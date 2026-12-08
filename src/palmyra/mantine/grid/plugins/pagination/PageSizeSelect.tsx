import { Select } from "@mantine/core";

interface PageSizeSelectProps {
    value: number;
    options: number[];
    disabled?: boolean;
    onChange: (value: string | null) => void;
}

function PageSizeSelect(props: PageSizeSelectProps) {
    const { value, options, disabled, onChange } = props;
    return (
        <Select size="xs" className="py-pagination-size"
            value={String(value)}
            onChange={onChange}
            disabled={disabled}
            checkIconPosition="right"
            allowDeselect={false}
            comboboxProps={{ withinPortal: true }}
            data={options.map((s) => ({ value: String(s), label: String(s) }))} />
    );
}

export { PageSizeSelect };
