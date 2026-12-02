import { getByPath as e, setByPath as t, useGridInlineEdit as n } from "./useGridInlineEdit.js";
import r from "./BaseTable.js";
import { resolveGridPersistence as i } from "./gridPersistence.js";
import { useLSQueryOptions as a } from "./useLSQueryOptions.js";
import { useGridSelection as o } from "./useGridSelection.js";
import { useGridExpansion as s } from "./useGridExpansion.js";
import { Anchor as c, Group as l, Loader as u, LoadingOverlay as d, Stack as f, Text as p } from "@mantine/core";
import { EmptyChildTable as m, NoopGridCustomizer as h, StoreFactoryContext as g, generateColumns as _, useServerQuery as ee } from "@palmyralabs/rt-forms";
import { useContext as te, useEffect as ne, useImperativeHandle as v, useMemo as y, useRef as b } from "react";
import { Fragment as x, jsx as S, jsxs as C } from "react/jsx-runtime";
//#region src/palmyra/mantine/grid/base/ApiDataTable.tsx
var w = (e) => {
	let t = Number(e);
	return isNaN(t) ? 0 : t;
}, T = (t, n, r) => {
	if (typeof r == "function") return r(t, n);
	let i = t.map((t) => e(t, n)).filter((e) => e != null && e !== "");
	switch (r) {
		case "count": return t.length;
		case "sum": return i.reduce((e, t) => e + w(t), 0);
		case "avg": return i.length ? i.reduce((e, t) => e + w(t), 0) / i.length : 0;
		case "min": return i.length ? Math.min(...i.map(w)) : "";
		case "max": return i.length ? Math.max(...i.map(w)) : "";
		default: return "";
	}
}, E = (e, t) => typeof e == "number" ? t === "avg" ? e.toFixed(2) : Number.isInteger(e) ? e.toLocaleString() : e.toFixed(2) : e, D = (e, t, n) => {
	let r = !1;
	e.forEach((e) => {
		let i = e?.meta?.attribute || e?.accessorKey || e?.id;
		if (i && t[i] != null) {
			let n = t[i];
			e.footer = (e) => E(T(e.table.getRowModel().rows.map((e) => e.original), i, n), n);
		} else !r && n && e?.id !== "py-row-actions" && (e.footer = () => n, r = !0);
	});
};
function O(e) {
	let { columns: w, EmptyChild: T } = e, E = T || m, O = e.customizer || h, k = i(e), A = a({
		lsKey: k.key,
		pageSize: e.pageSize,
		mode: k.mode
	}), j = k.enabled ? {
		...e.initParams,
		...A.getLSOptions()
	} : { ...e.initParams }, M = y(() => {
		let t = e.transformRequest;
		if (!t) return e.storeOptions;
		let n = e.storeOptions || {}, r = n.axiosCustomizer;
		return {
			...n,
			axiosCustomizer: (e) => {
				r && r(e), e.interceptors.request.use((e) => {
					try {
						return t(e) || e;
					} catch {
						return e;
					}
				});
			}
		};
	}, [e.storeOptions, e.transformRequest]), N = {
		...e,
		storeOptions: M,
		initParams: j
	}, P = ee(N), re = b(null), F = e.ref ?? re;
	v(F, () => {
		if (k.enabled) {
			let e = (e) => {
				A.setSortColumns(e), P.setSortColumns(e);
			}, t = (e) => {
				A.setQuickSearch(e), P.setQuickSearch(e);
			}, n = (e) => {
				A.setFilter(e), P.setFilter(e);
			}, r = (e) => {
				A.setPage(e), P.gotoPage(e);
			}, i = (e) => {
				A.setPageSize(e), P.setPageSize(e);
			}, a = () => {
				let e = P.nextPage();
				return e >= 0 && A.setPage(e), e;
			}, o = () => {
				let e = P.prevPage();
				return e >= 0 ? A.setPage(e) : A.resetPage(), e;
			};
			return {
				...P,
				setQuickSearch: t,
				setFilter: n,
				gotoPage: r,
				nextPage: a,
				prevPage: o,
				setPageSize: i,
				setSortColumns: e
			};
		}
		return P;
	}, [P]);
	let I = P.getCurrentData();
	I != null && !Array.isArray(I) && console.warn("[grid] query result must be an array of rows; got", I, "— check transformResult (it must return { result: any[] }).");
	let L = Array.isArray(I) || I == null ? I : [], R = b([]);
	R.current = Array.isArray(L) ? L : [];
	let z = e.idProperty || "id", B = te(g), V = y(() => B?.getGridStore?.(e.storeOptions || {}, e.endPoint, z), [
		B,
		e.endPoint,
		z
	]), H = o({
		selectable: e.selectable,
		idKey: z,
		dataRef: R,
		position: e.checkboxPosition || "first",
		maxSelected: e.maxSelected,
		defaultSelectedIds: e.defaultSelectedIds,
		defaultSelected: e.defaultSelected,
		defaultSelectBy: e.defaultSelectBy,
		isRowSelectable: e.isRowSelectable,
		getTotalRecords: () => P.getTotalRecords?.() || (R.current || []).length,
		fetchAllRows: e.selectAllPages ? async () => {
			if (!V?.query) return R.current || [];
			let e = P.getTotalRecords?.() || 0, t = P.getQueryRequest?.() || {};
			return (await V.query({
				...t,
				offset: 0,
				limit: e || void 0,
				total: !1
			}))?.result || [];
		} : void 0,
		onSelectionChange: e.onSelectionChange
	}), U = e.onCellSave ? e.onCellSave : e.autoSave ? (n) => {
		let r = B?.getFormStore?.({}, e.endPoint, z);
		if (!r?.put) return Promise.reject(/* @__PURE__ */ Error("No form store available"));
		let i = { [z]: n.id };
		return t(i, n.attribute, n.value), r.put(i);
	} : void 0, W = e.onRowSave ? e.onRowSave : e.autoSave ? (n, r, i) => {
		let a = B?.getFormStore?.({}, e.endPoint, z);
		if (!a?.put) return Promise.reject(/* @__PURE__ */ Error("No form store available"));
		let o = { [z]: i };
		return Object.keys(r).forEach((e) => t(o, e, r[e])), a.put(o);
	} : void 0, G = n({
		editable: e.editable,
		editableColumns: e.editableColumns,
		editors: e.editors,
		idKey: z,
		onCellEdit: e.onCellEdit,
		isCellEditable: e.isCellEditable,
		getEditorType: e.getEditorType,
		save: U,
		updateRowOnSave: e.updateRowOnSave,
		onSaveSuccess: e.onSaveSuccess,
		onSaveError: e.onSaveError,
		onValidityChange: e.onValidityChange,
		onEditsChange: e.onEditsChange,
		rowEdit: e.rowEdit,
		rowActionsPosition: e.rowActionsPosition,
		rowEditIcon: e.rowEditIcon,
		rowSaveIcon: e.rowSaveIcon,
		rowCancelIcon: e.rowCancelIcon,
		renderRowActions: e.renderRowActions,
		rowSave: W,
		onRowSaveSuccess: e.onRowSaveSuccess,
		onRowSaveError: e.onRowSaveError
	}), K = s({
		expandable: e.expandable,
		idKey: z,
		getSubRows: e.getSubRows,
		childrenKey: e.childrenKey,
		loadChildren: e.loadChildren,
		renderDetail: e.renderDetail,
		getRowCanExpand: e.getRowCanExpand,
		accordion: e.accordion,
		expandOnRowClick: e.expandOnRowClick,
		treeLines: e.treeLines,
		expanded: e.expanded,
		defaultExpanded: e.defaultExpanded,
		expandPosition: e.expandPosition,
		onExpandedChange: e.onExpandedChange
	});
	ne(() => {
		e.selectionRef && (e.selectionRef.current = {
			selectedRows: H.selectedRows,
			selectedIds: H.selectedIds,
			clear: H.clear,
			selectIds: H.selectIds,
			selectAllPages: H.selectAllPages
		}), e.editRef && (e.editRef.current = {
			edits: G.edits,
			getEditedRows: G.getEditedRows,
			getErrors: G.getErrors,
			isValid: G.isValid,
			undo: G.undo,
			redo: G.redo,
			canUndo: G.canUndo,
			canRedo: G.canRedo,
			clear: G.clear
		}), e.expandRef && (e.expandRef.current = K.api);
	});
	let q = (w || []).filter((e) => !e.hideColumn), J = _(q, O);
	G.enabled && G.preProcessColumns(J), H.enabled && H.preProcessColumns(J), K.enabled && K.preProcessColumns(J), e.aggregations && D(J, e.aggregations, e.summaryLabel);
	let Y = e.showFooter || !!e.aggregations, ie = e.onRowClick ? (t) => {
		e.onRowClick(t);
	} : () => {}, X = (e, t) => ({
		...e,
		...t,
		state: {
			...e.state || {},
			...t.state || {}
		},
		meta: {
			...e.meta || {},
			...t.meta || {}
		}
	}), Z = e.tableOptions || {};
	H.enabled && (Z = X(Z, H.getTableOptions())), K.enabled && (Z = X(Z, K.getTableOptions())), G.enabled && (Z = X(Z, G.getTableOptions()));
	let Q = F.current?.setSortColumns || P.setSortColumns, ae = y(() => K.decorateData(L), [L, K.childrenState]), $ = H.banner, oe = e.loadingOverlay !== !1 && !!P.isLoading, se = e.loader || /* @__PURE__ */ C(f, {
		align: "center",
		gap: 10,
		className: "py-grid-loader",
		children: [/* @__PURE__ */ S(u, {
			size: "lg",
			type: "bars",
			color: "indigo"
		}), /* @__PURE__ */ S(p, {
			size: "sm",
			fw: 500,
			c: "dimmed",
			children: e.loadingText || "Loading…"
		})]
	});
	return /* @__PURE__ */ C("div", {
		className: "py-grid-loading-wrapper",
		children: [
			/* @__PURE__ */ S(d, {
				visible: oe,
				zIndex: 5,
				transitionProps: { duration: 150 },
				overlayProps: {
					radius: "md",
					blur: 2,
					backgroundOpacity: .55
				},
				loaderProps: { children: se }
			}),
			H.enabled && ($.showSelectAll || $.showClearAll) && /* @__PURE__ */ S(l, {
				gap: "xs",
				justify: "center",
				className: "py-grid-select-all-banner",
				children: $.showSelectAll ? /* @__PURE__ */ C(x, { children: [/* @__PURE__ */ C(p, {
					size: "xs",
					c: "dimmed",
					children: [
						"All ",
						$.pageCount,
						" on this page selected."
					]
				}), $.loading ? /* @__PURE__ */ S(u, { size: "xs" }) : /* @__PURE__ */ C(c, {
					size: "xs",
					onClick: $.onSelectAll,
					children: ["Select all ", $.total]
				})] }) : /* @__PURE__ */ C(x, { children: [/* @__PURE__ */ C(p, {
					size: "xs",
					c: "dimmed",
					children: [
						"All ",
						H.selectedIds.length,
						" selected."
					]
				}), /* @__PURE__ */ S(c, {
					size: "xs",
					onClick: $.onClear,
					children: "Clear selection"
				})] })
			}),
			/* @__PURE__ */ S(r, {
				columnDefs: J,
				EmptyChild: E,
				customizer: O,
				showFooter: Y,
				rowData: ae,
				onRowClick: ie,
				onColumnSort: Q,
				initParams: N.initParams,
				tableOptions: Z,
				onTableReady: e.onTableReady,
				tableRef: e.tableRef,
				groupBy: e.groupBy,
				groupCollapsible: e.groupCollapsible,
				defaultCollapsedGroups: e.defaultCollapsedGroups,
				aggregations: e.aggregations,
				columnPinning: e.columnPinning,
				rowPinning: e.rowPinning,
				idProperty: z,
				stickyHeader: e.stickyHeader,
				maxHeight: e.maxHeight
			})
		]
	});
}
//#endregion
export { O as ApiDataTable };
