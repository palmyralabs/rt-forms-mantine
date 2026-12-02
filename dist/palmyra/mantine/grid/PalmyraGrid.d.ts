import { IPalmyraGrid, PalmyraGridOptions } from '@palmyralabs/rt-forms';
import { RefObject } from 'react';
import { GridXExtraProps } from './GridX';
type PalmyraGridProps<ControlPropsType> = PalmyraGridOptions<ControlPropsType> & {
    ref?: RefObject<IPalmyraGrid>;
} & GridXExtraProps;
declare function PalmyraGrid<ControlPropsType>(props: PalmyraGridProps<ControlPropsType>): import('react').JSX.Element;
export { PalmyraGrid };
