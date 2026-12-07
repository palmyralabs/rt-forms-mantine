import { RefObject } from 'react';
type FilterSource = 'search' | 'filter' | 'quickSearch';
type FilterGroupName = FilterSource | (string & {});
type FilterAction = 'change' | 'add' | 'apply' | 'reset';
type FilterGroups = Record<string, Record<string, any>> & {
    search: Record<string, any>;
    filter: Record<string, any>;
    quickSearch: Record<string, any>;
};
interface FilterMeta {
    order: Record<string, number>;
}
interface FilterEvent {
    action: FilterAction;
    group: FilterGroupName;
    value: Record<string, any>;
    groups: FilterGroups;
}
type FilterListener = (event: FilterEvent) => void;
type FilterCombiner = (groups: FilterGroups, meta: FilterMeta) => Record<string, any>;
interface IFilterGroupController {
    onChange: (name: FilterGroupName, value: Record<string, any>) => void;
    addFilter: (name: FilterGroupName, value: Record<string, any>) => void;
    applyFilter: (name: FilterGroupName, value: Record<string, any>) => void;
    reset: (name?: FilterGroupName, attribute?: string | string[]) => void;
    setGroup: (name: FilterGroupName, value: Record<string, any>) => void;
    seedGroup: (name: FilterGroupName, value: Record<string, any>) => void;
    getGroup: (name: FilterGroupName) => Record<string, any>;
    getGroups: () => FilterGroups;
    getCombined: () => Record<string, any>;
    apply: () => void;
    subscribe: (listener: FilterListener) => (() => void);
}
declare const combineFilterGroups: FilterCombiner;
declare const latestFilterGroup: FilterCombiner;
declare const useFilterGroups: (queryRef: RefObject<any>, combine?: FilterCombiner) => IFilterGroupController;
export { useFilterGroups, combineFilterGroups, latestFilterGroup };
export type { FilterGroups, FilterCombiner, FilterAction, FilterEvent, FilterListener, FilterMeta, IFilterGroupController, FilterSource, FilterGroupName };
