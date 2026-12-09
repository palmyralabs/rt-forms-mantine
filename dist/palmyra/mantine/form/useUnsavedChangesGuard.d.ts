import { RefObject } from 'react';
type DataGetter = () => any;
export interface IUnsavedGuardOptions {
    enabled?: boolean;
    baseline?: any;
    captureOnMount?: boolean;
    warnOnUnload?: boolean;
    message?: string;
    isEqual?: (a: any, b: any) => boolean;
    confirmFn?: (message: string) => boolean;
}
export interface IUnsavedGuard {
    isDirty: () => boolean;
    captureBaseline: (data?: any) => void;
    markSaved: (data?: any) => void;
    getBaseline: () => any;
    confirm: (onProceed: () => void, message?: string) => void;
}
declare const useUnsavedChangesGuard: (source: DataGetter | RefObject<any>, options?: IUnsavedGuardOptions) => IUnsavedGuard;
export { useUnsavedChangesGuard };
