import { BaseTableOptions } from '@palmyralabs/rt-forms';
import { RefObject } from 'react';
import { GridPersistenceMode } from './gridPersistence';
type AggSpecB = 'sum' | 'avg' | 'count' | 'min' | 'max' | ((rows: any[], attribute: string) => any);
type BaseTableExtra = {
    tableRef?: RefObject<any>;
    tableOptions?: any;
    onTableReady?: (table: any) => void;
    groupBy?: string;
    groupCollapsible?: boolean;
    defaultCollapsedGroups?: string[];
    aggregations?: Record<string, AggSpecB>;
    columnPinning?: {
        left?: string[];
        right?: string[];
    };
    rowPinning?: {
        top?: string[];
        bottom?: string[];
    };
    idProperty?: string;
    stickyHeader?: boolean;
    maxHeight?: number | string;
    columnWidthPersist?: {
        key: string;
        mode: GridPersistenceMode;
    };
};
export default function BaseTable(props: BaseTableOptions & BaseTableExtra): import('react').JSX.Element;
export {};
