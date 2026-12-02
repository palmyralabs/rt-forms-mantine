import { Ref } from 'react';
import { ITusDropZoneProps, ITusDropZoneRef } from './TusDropZone';
interface TusUploadFieldProps extends Omit<ITusDropZoneProps, 'variant'> {
    label?: string;
    required?: boolean;
    uploadRef?: Ref<ITusDropZoneRef>;
}
declare const TusUploadField: (props: TusUploadFieldProps) => import('react').JSX.Element;
export { TusUploadField };
export type { TusUploadFieldProps };
