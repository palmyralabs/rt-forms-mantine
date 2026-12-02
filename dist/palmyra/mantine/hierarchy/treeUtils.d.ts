import { HierarchyNode } from './types';
declare const toId: (node: HierarchyNode, idKey: string) => string;
declare const childrenOf: (node: HierarchyNode, childrenKey: string) => HierarchyNode[];
declare const findNode: (tree: HierarchyNode[], id: string, idKey: string, childrenKey: string) => HierarchyNode | null;
declare const findParent: (tree: HierarchyNode[], id: string, idKey: string, childrenKey: string, parent?: HierarchyNode | null) => HierarchyNode | null;
declare const getAncestorIds: (tree: HierarchyNode[], id: string, idKey: string, childrenKey: string) => string[];
declare const collectIds: (tree: HierarchyNode[], idKey: string, childrenKey: string, onlyWithChildren?: boolean) => string[];
declare const isDescendant: (node: HierarchyNode, maybeId: string, idKey: string, childrenKey: string) => boolean;
declare const updateNode: (tree: HierarchyNode[], id: string, idKey: string, childrenKey: string, updater: (n: HierarchyNode) => HierarchyNode) => HierarchyNode[];
declare const setChildren: (tree: HierarchyNode[], id: string, idKey: string, childrenKey: string, kids: HierarchyNode[]) => HierarchyNode[];
declare const removeNode: (tree: HierarchyNode[], id: string, idKey: string, childrenKey: string) => {
    tree: HierarchyNode[];
    removed: HierarchyNode | null;
};
declare const insertNode: (tree: HierarchyNode[], parentId: string | null, node: HierarchyNode, index: number, idKey: string, childrenKey: string) => HierarchyNode[];
declare const indexOfChild: (tree: HierarchyNode[], parentId: string | null, id: string, idKey: string, childrenKey: string) => number;
export { toId, childrenOf, findNode, findParent, getAncestorIds, collectIds, isDescendant, updateNode, setChildren, removeNode, insertNode, indexOfChild };
