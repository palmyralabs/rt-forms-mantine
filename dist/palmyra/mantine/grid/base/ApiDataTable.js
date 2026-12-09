import { getByPath as e, setByPath as t, useGridInlineEdit as n } from "./useGridInlineEdit.js";
import { resolveGridPersistence as r } from "./gridPersistence.js";
import i from "./BaseTable.js";
import { useLSQueryOptions as a } from "./useLSQueryOptions.js";
import { useGridSelection as o } from "./useGridSelection.js";
import { useGridExpansion as ee } from "./useGridExpansion.js";
import { Anchor as s, Button as te, Center as ne, Group as c, Loader as l, LoadingOverlay as u, Stack as d, Text as f } from "@mantine/core";
import { EmptyChildTable as p, NoopGridCustomizer as m, StoreFactoryContext as re, generateColumns as ie, useServerQuery as h } from "@palmyralabs/rt-forms";
import { useContext as g, useEffect as _, useImperativeHandle as ae, useMemo as v, useRef as y, useState as b } from "react";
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
}, E = (e, t) => typeof e == "number" ? t === "avg" ? e.toFixed(2) : Number.isInteger(e) ? e.toLocaleString() : e.toFixed(2) : e, oe = (e, t, n) => {
	let r = !1;
	e.forEach((e) => {
		let i = e?.meta?.attribute || e?.accessorKey || e?.id;
		if (i && t[i] != null) {
			let n = t[i];
			e.footer = (e) => E(T(e.table.getRowModel().rows.map((e) => e.original), i, n), n);
		} else !r && n && e?.id !== "py-row-actions" && (e.footer = () => n, r = !0);
	});
};
function D(e) {
	let { columns: w, EmptyChild: T } = e, E = T || p, D = e.customizer || m, O = r(e), k = a({
		lsKey: O.key,
		pageSize: e.pageSize,
		mode: O.mode
	}), se = O.enabled ? {
		...e.initParams,
		...k.getLSOptions()
	} : { ...e.initParams }, A = v(() => {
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
	}, [e.storeOptions, e.transformRequest]), j = {
		...e,
		storeOptions: A,
		initParams: se
	}, M = h(j), ce = y(null), N = e.ref ?? ce;
	ae(N, () => {
		if (O.enabled) {
			let e = (e) => {
				k.setSortColumns(e), M.setSortColumns(e);
			}, t = (e) => {
				k.setQuickSearch(e), M.setQuickSearch(e);
			}, n = (e) => {
				k.setFilter(e), M.setFilter(e);
			}, r = (e) => {
				k.setPage(e), M.gotoPage(e);
			}, i = (e) => {
				k.setPageSize(e), M.setPageSize(e);
			}, a = () => {
				let e = M.nextPage();
				return e >= 0 && k.setPage(e), e;
			}, o = () => {
				let e = M.prevPage();
				return e >= 0 ? k.setPage(e) : k.resetPage(), e;
			};
			return {
				...M,
				setQuickSearch: t,
				setFilter: n,
				gotoPage: r,
				nextPage: a,
				prevPage: o,
				setPageSize: i,
				setSortColumns: e
			};
		}
		return M;
	}, [M]);
	let P = M.getCurrentData();
	P != null && !Array.isArray(P) && console.warn("[grid] query result must be an array of rows; got", P, "— check transformResult (it must return { result: any[] }).");
	let F = Array.isArray(P) || P == null ? P : [], I = (e.paginationOptions?.mode || "pages") === "loadMore", [L, R] = b([]), z = y(-1);
	_(() => {
		if (!I || F == null) return;
		let e = M.getPageNo?.() ?? 0;
		R((t) => e > z.current ? (z.current = e, e <= 0 ? [...F] : [...t, ...F]) : (z.current = e, e <= 0 ? [...F] : t));
	}, [F, I]);
	let B = I ? L : F, V = y([]);
	V.current = Array.isArray(B) ? B : [];
	let H = e.idProperty || "id", U = g(re), W = v(() => U?.getGridStore?.(e.storeOptions || {}, e.endPoint, H), [
		U,
		e.endPoint,
		H
	]), G = o({
		selectable: e.selectable,
		idKey: H,
		dataRef: V,
		position: e.checkboxPosition || "first",
		maxSelected: e.maxSelected,
		defaultSelectedIds: e.defaultSelectedIds,
		defaultSelected: e.defaultSelected,
		defaultSelectBy: e.defaultSelectBy,
		isRowSelectable: e.isRowSelectable,
		getTotalRecords: () => M.getTotalRecords?.() || (V.current || []).length,
		fetchAllRows: e.selectAllPages ? async () => {
			if (!W?.query) return V.current || [];
			let e = M.getTotalRecords?.() || 0, t = M.getQueryRequest?.() || {};
			return (await W.query({
				...t,
				offset: 0,
				limit: e || void 0,
				total: !1
			}))?.result || [];
		} : void 0,
		onSelectionChange: e.onSelectionChange
	}), le = e.onCellSave ? e.onCellSave : e.autoSave ? (n) => {
		let r = U?.getFormStore?.({}, e.endPoint, H);
		if (!r?.put) return Promise.reject(/* @__PURE__ */ Error("No form store available"));
		let i = { [H]: n.id };
		return t(i, n.attribute, n.value), r.put(i);
	} : void 0, ue = e.onRowSave ? e.onRowSave : e.autoSave ? (n, r, i) => {
		let a = U?.getFormStore?.({}, e.endPoint, H);
		if (!a?.put) return Promise.reject(/* @__PURE__ */ Error("No form store available"));
		let o = { [H]: i };
		return Object.keys(r).forEach((e) => t(o, e, r[e])), a.put(o);
	} : void 0, K = n({
		editable: e.editable,
		editableColumns: e.editableColumns,
		editors: e.editors,
		idKey: H,
		onCellEdit: e.onCellEdit,
		isCellEditable: e.isCellEditable,
		getEditorType: e.getEditorType,
		save: le,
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
		rowSave: ue,
		onRowSaveSuccess: e.onRowSaveSuccess,
		onRowSaveError: e.onRowSaveError
	}), q = ee({
		expandable: e.expandable,
		idKey: H,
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
	_(() => {
		e.selectionRef && (e.selectionRef.current = {
			selectedRows: G.selectedRows,
			selectedIds: G.selectedIds,
			clear: G.clear,
			selectIds: G.selectIds,
			selectAllPages: G.selectAllPages
		}), e.editRef && (e.editRef.current = {
			edits: K.edits,
			getEditedRows: K.getEditedRows,
			getErrors: K.getErrors,
			isValid: K.isValid,
			undo: K.undo,
			redo: K.redo,
			canUndo: K.canUndo,
			canRedo: K.canRedo,
			clear: K.clear
		}), e.expandRef && (e.expandRef.current = q.api);
	});
	let de = (w || []).filter((e) => !e.hideColumn), J = ie(de, D);
	K.enabled && K.preProcessColumns(J), G.enabled && G.preProcessColumns(J), q.enabled && q.preProcessColumns(J), e.aggregations && oe(J, e.aggregations, e.summaryLabel);
	let fe = e.showFooter || !!e.aggregations, pe = e.onRowClick ? (t) => {
		e.onRowClick(t);
	} : () => {}, Y = (e, t) => ({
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
	}), X = e.tableOptions || {};
	G.enabled && (X = Y(X, G.getTableOptions())), q.enabled && (X = Y(X, q.getTableOptions())), K.enabled && (X = Y(X, K.getTableOptions()));
	let me = N.current?.setSortColumns || M.setSortColumns, he = v(() => q.decorateData(B), [B, q.childrenState]), Z = G.banner, ge = e.loadingOverlay !== !1 && !!M.isLoading, _e = I ? M.getPageNo?.() ?? 0 : 0, Q = I ? M.getTotalPages?.() ?? 0 : 0, $ = I && Q > 0 && _e + 1 < Q, ve = () => {
		N.current?.nextPage?.();
	}, ye = e.loader || /* @__PURE__ */ C(d, {
		align: "center",
		gap: 10,
		className: "py-grid-loader",
		children: [/* @__PURE__ */ S(l, {
			size: "lg",
			type: "bars",
			color: "indigo"
		}), /* @__PURE__ */ S(f, {
			size: "sm",
			fw: 500,
			c: "dimmed",
			children: e.loadingText || "Loading…"
		})]
	});
	return /* @__PURE__ */ C("div", {
		className: "py-grid-loading-wrapper",
		children: [
			/* @__PURE__ */ S(u, {
				visible: ge,
				zIndex: 5,
				transitionProps: { duration: 150 },
				overlayProps: {
					radius: "md",
					blur: 2,
					backgroundOpacity: .55
				},
				loaderProps: { children: ye }
			}),
			G.enabled && (Z.showSelectAll || Z.showClearAll) && /* @__PURE__ */ S(c, {
				gap: "xs",
				justify: "center",
				className: "py-grid-select-all-banner",
				children: Z.showSelectAll ? /* @__PURE__ */ C(x, { children: [/* @__PURE__ */ C(f, {
					size: "xs",
					c: "dimmed",
					children: [
						"All ",
						Z.pageCount,
						" on this page selected."
					]
				}), Z.loading ? /* @__PURE__ */ S(l, { size: "xs" }) : /* @__PURE__ */ C(s, {
					size: "xs",
					onClick: Z.onSelectAll,
					children: ["Select all ", Z.total]
				})] }) : /* @__PURE__ */ C(x, { children: [/* @__PURE__ */ C(f, {
					size: "xs",
					c: "dimmed",
					children: [
						"All ",
						G.selectedIds.length,
						" selected."
					]
				}), /* @__PURE__ */ S(s, {
					size: "xs",
					onClick: Z.onClear,
					children: "Clear selection"
				})] })
			}),
			/* @__PURE__ */ S(i, {
				columnDefs: J,
				EmptyChild: E,
				customizer: D,
				showFooter: fe,
				rowData: he,
				onRowClick: pe,
				onColumnSort: me,
				initParams: j.initParams,
				tableOptions: X,
				onTableReady: e.onTableReady,
				tableRef: e.tableRef,
				groupBy: e.groupBy,
				groupCollapsible: e.groupCollapsible,
				defaultCollapsedGroups: e.defaultCollapsedGroups,
				aggregations: e.aggregations,
				columnPinning: e.columnPinning,
				rowPinning: e.rowPinning,
				idProperty: H,
				stickyHeader: e.stickyHeader,
				maxHeight: e.maxHeight,
				columnWidthPersist: O.enabled ? {
					key: O.key,
					mode: O.mode
				} : void 0
			}),
			I && /* @__PURE__ */ C(ne, {
				className: "py-grid-loadmore",
				children: [
					M.isLoading && /* @__PURE__ */ S(l, {
						size: "sm",
						type: "dots"
					}),
					!M.isLoading && $ && /* @__PURE__ */ S(te, {
						variant: "light",
						size: "xs",
						radius: "xl",
						onClick: ve,
						children: e.paginationOptions?.loadMoreLabel || "Load more"
					}),
					!$ && !M.isLoading && (V.current?.length || 0) > 0 && /* @__PURE__ */ S(f, {
						size: "xs",
						c: "dimmed",
						children: e.paginationOptions?.endLabel || "No more records"
					})
				]
			})
		]
	});
}
//#endregion
export { D as ApiDataTable };
