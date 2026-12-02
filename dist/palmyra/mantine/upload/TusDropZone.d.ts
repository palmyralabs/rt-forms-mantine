interface ITusDropZoneProps {
    endpoint: string;
    accept?: string[];
    maxSize?: number;
    maxSizeMB?: number;
    allowSingleFile?: boolean;
    multiple?: boolean;
    variant?: 'normal' | 'compact';
    chunkSize?: number;
    retryDelays?: number[];
    headers?: Record<string, string>;
    metadata?: (file: File) => Record<string, string>;
    withoutSubmitBtn?: boolean;
    autoUpload?: boolean;
    uploadDelay?: number;
    hint?: string;
    onFilesChange?: (files: File[]) => void;
    onUploadFinish?: (files: File[]) => void;
    onSuccess?: (file: File) => void;
    onError?: (error: any, file: File) => void;
    onMessage?: (type: 'error' | 'success', text: string) => void;
    onClose?: () => void;
    className?: string;
}
interface ITusDropZoneRef {
    hasFiles: () => boolean;
    triggerUpload: (onComplete?: () => void) => void;
    clear: () => void;
}
declare const TusDropZone: import('react').ForwardRefExoticComponent<ITusDropZoneProps & import('react').RefAttributes<ITusDropZoneRef>>;
export { TusDropZone };
export type { ITusDropZoneProps, ITusDropZoneRef };
