import { JSX } from "react";
import { TbBaselineDensityLarge, TbBaselineDensityMedium, TbBaselineDensitySmall } from "react-icons/tb";
import { DropdownButton } from "../../widget/DropdownButton";
import { DensityMode } from "./types";
import './DensityButton.css';

interface IDensityButtonProps {
    density: DensityMode;
    setDensity: (density: DensityMode) => void;
    title?: string;
    disabled?: boolean;
}

const DENSITY_OPTIONS: { value: DensityMode; label: string; icon: JSX.Element }[] = [
    { value: 'compact', label: 'Compact', icon: <TbBaselineDensitySmall /> },
    { value: 'standard', label: 'Standard', icon: <TbBaselineDensityMedium /> },
    { value: 'comfortable', label: 'Comfortable', icon: <TbBaselineDensityLarge /> },
];

const DensityButton = (props: IDensityButtonProps) => {
    const { density, setDensity } = props;

    return (
        <DropdownButton title={props.title || 'Density'} disabled={props.disabled}
            className="py-density-button"
            PrefixAdornment={<TbBaselineDensityMedium className="py-density-button-icon" />}>
            <div className="py-density-menu">
                {DENSITY_OPTIONS.map((o) => (
                    <button type="button" key={o.value}
                        className={`py-density-menu-item${density === o.value ? ' py-density-menu-item-active' : ''}`}
                        onClick={() => setDensity(o.value)}>
                        <span className="py-density-menu-item-icon">{o.icon}</span>
                        <span>{o.label}</span>
                    </button>
                ))}
            </div>
        </DropdownButton>
    );
};

export { DensityButton };
export type { IDensityButtonProps };
