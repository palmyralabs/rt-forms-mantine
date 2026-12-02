import { IPageQueryable } from '@palmyralabs/rt-forms';
import { RefObject } from 'react';
import { EditableGridProps } from './EditableGrid';
type PalmyraEditGridProps = EditableGridProps & {
    ref?: RefObject<IPageQueryable>;
};
declare function PalmyraEditGrid(props: PalmyraEditGridProps): import('react').JSX.Element;
export { PalmyraEditGrid };
export type { PalmyraEditGridProps };
