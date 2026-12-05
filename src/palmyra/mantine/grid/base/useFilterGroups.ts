import { RefObject, useRef } from "react";

type FilterSource = 'search' | 'filter' | 'quickSearch';

type FilterGroupName = FilterSource | (string & {});

type FilterAction = 'change' | 'add' | 'apply' | 'reset';

type FilterGroups = Record<string, Record<string, any>> & {
    search: Record<string, any>,
    filter: Record<string, any>,
    quickSearch: Record<string, any>
};

interface FilterMeta {
    order: Record<string, number>
}

interface FilterEvent {
    action: FilterAction,
    group: FilterGroupName,
    value: Record<string, any>,
    groups: FilterGroups
}

type FilterListener = (event: FilterEvent) => void;

type FilterCombiner = (groups: FilterGroups, meta: FilterMeta) => Record<string, any>;

interface IFilterGroupController {
    onChange: (name: FilterGroupName, value: Record<string, any>) => void,
    addFilter: (name: FilterGroupName, value: Record<string, any>) => void,
    applyFilter: (name: FilterGroupName, value: Record<string, any>) => void,
    reset: (name?: FilterGroupName, attribute?: string | string[]) => void,
    setGroup: (name: FilterGroupName, value: Record<string, any>) => void,
    seedGroup: (name: FilterGroupName, value: Record<string, any>) => void,
    getGroup: (name: FilterGroupName) => Record<string, any>,
    getGroups: () => FilterGroups,
    getCombined: () => Record<string, any>,
    apply: () => void,
    subscribe: (listener: FilterListener) => (() => void)
}

const combineFilterGroups: FilterCombiner = (g) => ({ ...g.search, ...g.filter, ...g.quickSearch });

const latestFilterGroup: FilterCombiner = (groups, meta) => {
    const order = meta?.order || {};
    const names = Object.keys(groups).sort((a, b) => (order[a] || 0) - (order[b] || 0));
    return names.reduce((acc, n) => ({ ...acc, ...groups[n] }), {} as Record<string, any>);
};

const useFilterGroups = (
    queryRef: RefObject<any>,
    combine?: FilterCombiner
): IFilterGroupController => {
    const groupsRef = useRef<FilterGroups>({ search: {}, filter: {}, quickSearch: {} });
    const orderRef = useRef<Record<string, number>>({});
    const seqRef = useRef<number>(0);
    const listenersRef = useRef<Set<FilterListener>>(new Set());
    const combinerRef = useRef<FilterCombiner>(latestFilterGroup);
    combinerRef.current = combine || latestFilterGroup;

    const controllerRef = useRef<IFilterGroupController | null>(null);
    if (!controllerRef.current) {
        const getCombined = () => combinerRef.current(groupsRef.current, { order: orderRef.current });
        const apply = () => { queryRef.current?.setFilter?.(getCombined()); };
        const mark = (name: string) => { orderRef.current = { ...orderRef.current, [name]: ++seqRef.current }; };
        const write = (name: FilterGroupName, value: Record<string, any>) => {
            groupsRef.current = { ...groupsRef.current, [name]: value || {} };
            mark(name);
        };
        const emit = (action: FilterAction, name: FilterGroupName, value: Record<string, any>) => {
            const event: FilterEvent = { action, group: name, value: value || {}, groups: groupsRef.current };
            listenersRef.current.forEach((l) => l(event));
        };
        controllerRef.current = {
            onChange: (name, value) => { write(name, value); apply(); emit('change', name, value); },
            addFilter: (name, value) => { write(name, { ...(groupsRef.current[name] || {}), ...(value || {}) }); apply(); emit('add', name, value); },
            applyFilter: (name, value) => { write(name, value); apply(); emit('apply', name, value); },
            reset: (name, attribute) => {
                if (name) {
                    if (attribute) {
                        const attrs = Array.isArray(attribute) ? attribute : [attribute];
                        const next = { ...(groupsRef.current[name] || {}) };
                        attrs.forEach((a) => { delete next[a]; });
                        write(name, next);
                    } else {
                        write(name, {});
                    }
                } else {
                    groupsRef.current = { search: {}, filter: {}, quickSearch: {} };
                }
                apply();
                emit('reset', name || 'all', {});
            },
            setGroup: (name, value) => { write(name, value); apply(); emit('change', name, value); },
            seedGroup: (name, value) => { write(name, value); },
            getGroup: (name) => groupsRef.current[name] || {},
            getGroups: () => groupsRef.current,
            getCombined,
            apply,
            subscribe: (listener) => {
                listenersRef.current.add(listener);
                return () => { listenersRef.current.delete(listener); };
            }
        };
    }
    return controllerRef.current;
};

export { useFilterGroups, combineFilterGroups, latestFilterGroup };
export type { FilterGroups, FilterCombiner, FilterAction, FilterEvent, FilterListener, FilterMeta, IFilterGroupController, FilterSource, FilterGroupName };
