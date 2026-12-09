import { RefObject, useCallback, useEffect, useRef } from 'react';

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

const stableStringify = (value: any): string => {
    const seen = new WeakSet();
    const walk = (v: any): any => {
        if (v === undefined) return null;
        if (v === null || typeof v !== 'object') return v;
        if (seen.has(v)) return null;
        seen.add(v);
        if (Array.isArray(v)) return v.map(walk);
        const out: any = {};
        Object.keys(v).sort().forEach((k) => {
            const child = walk(v[k]);
            if (child !== null && child !== '') out[k] = child;
            else if (v[k] === 0 || v[k] === false) out[k] = v[k];
        });
        return out;
    };
    try {
        return JSON.stringify(walk(value));
    } catch (e) {
        return '';
    }
};

const defaultEqual = (a: any, b: any): boolean => stableStringify(a) === stableStringify(b);

const resolveGetData = (source: DataGetter | RefObject<any>): DataGetter => {
    if (typeof source === 'function') return source;
    return () => {
        const cur: any = source?.current;
        return cur && typeof cur.getData === 'function' ? cur.getData() : undefined;
    };
};

const useUnsavedChangesGuard = (
    source: DataGetter | RefObject<any>,
    options: IUnsavedGuardOptions = {}
): IUnsavedGuard => {
    const enabled = options.enabled !== false;
    const isEqual = options.isEqual || defaultEqual;
    const message = options.message || 'You have unsaved changes. Leave without saving?';

    const getData = useCallback(resolveGetData(source), [source]);
    const baselineRef = useRef<any>(options.baseline);
    const capturedRef = useRef<boolean>(options.baseline !== undefined);

    const captureBaseline = useCallback((data?: any) => {
        baselineRef.current = data !== undefined ? data : getData();
        capturedRef.current = true;
    }, [getData]);

    const isDirty = useCallback((): boolean => {
        if (!enabled || !capturedRef.current) return false;
        return !isEqual(getData(), baselineRef.current);
    }, [enabled, getData, isEqual]);

    useEffect(() => {
        if (options.captureOnMount === false || capturedRef.current) return;
        captureBaseline();
    }, []);

    useEffect(() => {
        if (!enabled || !options.warnOnUnload || typeof window === 'undefined') return;
        const handler = (e: BeforeUnloadEvent) => {
            if (isDirty()) {
                e.preventDefault();
                e.returnValue = '';
                return '';
            }
        };
        window.addEventListener('beforeunload', handler);
        return () => window.removeEventListener('beforeunload', handler);
    }, [enabled, options.warnOnUnload, isDirty]);

    const confirm = useCallback((onProceed: () => void, msg?: string) => {
        if (!isDirty()) { onProceed(); return; }
        const ask = options.confirmFn
            || (typeof window !== 'undefined' ? window.confirm.bind(window) : () => true);
        if (ask(msg || message)) onProceed();
    }, [isDirty, message, options.confirmFn]);

    return {
        isDirty,
        captureBaseline,
        markSaved: captureBaseline,
        getBaseline: () => baselineRef.current,
        confirm
    };
};

export { useUnsavedChangesGuard };
