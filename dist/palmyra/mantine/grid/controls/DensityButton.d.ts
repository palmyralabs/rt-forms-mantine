import { JSX } from 'react';
import { DensityMode } from './types';
interface IDensityButtonProps {
    density: DensityMode;
    setDensity: (density: DensityMode) => void;
    title?: string;
    disabled?: boolean;
}
declare const DensityButton: (props: IDensityButtonProps) => JSX.Element;
export { DensityButton };
export type { IDensityButtonProps };
