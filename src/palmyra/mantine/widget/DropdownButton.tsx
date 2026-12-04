import { Button, Indicator, IndicatorProps, Popover } from "@mantine/core";
import { JSX, RefObject, useImperativeHandle, useState } from "react";
import { MdKeyboardArrowDown } from "react-icons/md";
import './DropDownButton.css';

interface IDropdownButtonOptions {
    title: string,
    className?: string,
    disabled?: boolean,
    PrefixAdornment?: JSX.Element,
    children?: any,
    width?: string,
    hasFilter?: boolean;
    indicatorProps?: IndicatorProps
}

interface IDropdown {
    open: () => void
    close: () => void
}

function DropdownButton(props: IDropdownButtonOptions & { ref?: RefObject<IDropdown | null> }) {
    const [dropdownOpen, setDropdownOpen] = useState<boolean>(false);
    const className = props.className || "py-dropdown-button"

    useImperativeHandle(props.ref, () => {
        return {
            open() {
                setDropdownOpen(true);
            },
            close() {
                setDropdownOpen(false);
            }
        }
    }, [])

    const PrefixAdornment = props.PrefixAdornment || <></>
    const SuffixAdornment = <MdKeyboardArrowDown
        className={`py-dropdown-button-arrow ${dropdownOpen ? 'open' : ''} `} />

    const onClose = () => {
        setDropdownOpen(!dropdownOpen);
    }

    return <>
        <Popover withArrow shadow="md" position="bottom-end" width={props.width} opened={dropdownOpen} onChange={onClose} >
            <Popover.Target>
                <Indicator
                    inline
                    processing
                    color="red"
                    size={12}
                    disabled={!props?.hasFilter}
                    withBorder
                    {...props?.indicatorProps}
                >
                    <Button className={className}
                        disabled={props.disabled}
                        fullWidth={false}
                        rightSection={SuffixAdornment}
                        leftSection={PrefixAdornment}
                        onClick={() => setDropdownOpen(!dropdownOpen)}>
                        <span>{props.title}</span>
                    </Button>
                </Indicator>
            </Popover.Target>

            <Popover.Dropdown
                className="py-popover-dropdown"
            >
                {props.children}
            </Popover.Dropdown>

        </Popover>
    </>
}

export { DropdownButton };
export type { IDropdown, IDropdownButtonOptions };

