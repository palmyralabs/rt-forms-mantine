interface UploadOptions {
    endpoint: string;
    files: File[];
    chunkSize?: number;
    retryDelays?: number[];
    headers?: Record<string, string>;
    metadata?: (file: File) => Record<string, string>;
    onRefresh?: () => void;
    onUploadFinish?: () => void;
    onSuccess?: (file: File) => void;
    onError?: (error: any, file: File) => void;
    onAfterResponse?: (res: any, file: File) => void;
    onProgress?: (file: File, bytesUploaded: number, bytesTotal: number) => void;
    onMessage?: (type: 'error' | 'success', text: string) => void;
    onClose?: () => void;
    setLoading?: (loading: boolean) => void;
    setFileList?: (files: File[]) => void;
}
declare const uploadFilesWithTus: (options: UploadOptions) => void;
export { uploadFilesWithTus };
export type { UploadOptions };
