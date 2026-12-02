import { ReactNode } from 'react';
interface CopyableValueProps {
    value: any;
    copyable?: boolean;
    children: ReactNode;
}
declare const CopyableValue: ({ value, copyable, children }: CopyableValueProps) => import('react').JSX.Element;
export { CopyableValue };
