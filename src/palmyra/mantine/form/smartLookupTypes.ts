import { ReactNode } from "react";
import { IServerLookupDefinition } from "./types";

interface IAddFormParams {
    searchText: string;
    data: Record<string, any>;
    setData: (next: Record<string, any>) => void;
}

interface ISmartLookupExtras {
    renderAddForm?: (params: IAddFormParams) => ReactNode;
    allowAdd?: boolean | ((searchText: string) => boolean);
    display?: 'inline' | 'popover' | 'modal';
    addLabel?: (searchText: string) => string;
    addTitle?: string | ((searchText: string) => string);
    createEndPoint?: string;
    getCreatePayload?: (data: any, searchText: string) => any;
    onSave?: (data: any, searchText: string) => Promise<any>;
    getCreatedRecord?: (response: any, data: any) => any;
    createLabel?: string;
    cancelLabel?: string;
    onSaveSuccess?: (record: any) => void;
    onSaveFailure?: (error: any) => void;
    onCreateSuccess?: (record: any) => void;
    onCreateError?: (error: any) => void;
    transformResult?: (response: any) => any[];
}

type ISmartLookupDefinition = IServerLookupDefinition & ISmartLookupExtras;

export type { ISmartLookupDefinition, ISmartLookupExtras, IAddFormParams };
