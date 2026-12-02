import { ReactNode } from 'react';
import { MantineInputFieldOptions } from './types';
declare const getLabelNode: (props: any) => ReactNode;
declare const getFieldLabel: (props: MantineInputFieldOptions) => string | import('react').JSX.Element;
declare const keyToString: (v: any) => any;
export { getFieldLabel, getLabelNode, keyToString };
