import { ApiDataTable as e } from "./base/ApiDataTable.js";
import { a as t } from "../../../chunks/tb.js";
import { FilterForm as n } from "./plugins/filter/FilterForm.js";
import { SelectablePagination as r } from "./plugins/pagination/SelectablePagination.js";
import { useFilterGroups as i } from "./base/useFilterGroups.js";
import { n as a } from "../../../chunks/InfoTooltip.js";
import { DropdownButton as o } from "../widget/DropdownButton.js";
import { buildFetchFailureStoreOptions as s } from "./util/buildFetchFailureHook.js";
import { useEffect as c, useMemo as l, useRef as u, useState as d } from "react";
import { Fragment as f, jsx as p, jsxs as m } from "react/jsx-runtime";
import '../../../assets/GridX.css';//#region src/palmyra/mantine/grid/GridX.tsx
function h(h) {
	let g = u(null), _ = h.ref ?? g, v = i(_, h.filterStrategy);
	h.filterControllerRef && (h.filterControllerRef.current = v);
	let y = l(() => {
		try {
			return JSON.stringify(h.filter);
		} catch {
			return String(h.filter);
		}
	}, [h.filter]), b = u(!0);
	c(() => {
		if (b.current) {
			b.current = !1, v.seedGroup("search", h.filter || {});
			return;
		}
		v.setGroup("search", h.filter || {});
	}, [y]);
	let x = u(!0);
	c(() => {
		if (x.current) {
			x.current = !1;
			return;
		}
		v.apply();
	}, [h.filterStrategy]);
	let S = u(h.onFilterEvent);
	S.current = h.onFilterEvent, c(() => v.subscribe((e) => {
		S.current?.(e);
	}), [v]);
	let C = u(null), w = u(null), T = u(null), E = h.topic || l(() => "id" + Math.random(), []), D = (e, t) => {
		if ([C, w].forEach((e) => {
			if (e.current && e.current.refresh) try {
				e.current.refresh();
			} catch (e) {
				console.error(e);
			}
		}), h.onDataChange) try {
			h.onDataChange(e, t);
		} catch (e) {
			console.error(e);
		}
	}, O = h.pagination?.ignoreSinglePage, k = h.getPluginOptions?.()?.density?.default || "standard", [A, j] = d(k), M = {
		...h.DataGridControlProps,
		queryRef: _,
		columns: h.columns,
		getPluginOptions: h.getPluginOptions,
		pageSize: h.pageSize,
		quickSearch: h.quickSearch,
		topic: E,
		ignoreSinglePage: O
	};
	M.tableRef = T, M.paginationOptions = h.paginationOptions, M.filterController = v, M.density = A, M.setDensity = j;
	let N = h.DataGridControls || ((e) => /* @__PURE__ */ p(f, { children: /* @__PURE__ */ p(o, {
		title: "Filter",
		PrefixAdornment: /* @__PURE__ */ p(t, {}),
		children: /* @__PURE__ */ p(n, { ...e })
	}) })), P = h.DataGridPagination || r, F = l(() => s(h.onFetchFailure, h.storeOptions), [h.onFetchFailure, h.storeOptions]), I = (h.paginationOptions?.mode || "pages") === "loadMore", L = h.paginationPosition || "bottom", R = !I && (L === "top" || L === "both"), z = !I && (L === "bottom" || L === "both");
	return /* @__PURE__ */ m(f, { children: [
		/* @__PURE__ */ m("div", {
			className: "py-datagrid-header",
			children: [/* @__PURE__ */ p("div", {
				className: "py-datagrid-header-right-container",
				children: /* @__PURE__ */ p("div", {
					className: "py-datagrid-title",
					children: a(h.title)
				})
			}), /* @__PURE__ */ p("div", {
				className: "py-datagrid-header-left-container",
				children: /* @__PURE__ */ p(N, { ...M })
			})]
		}),
		R && /* @__PURE__ */ p(P, {
			...M,
			ref: w
		}),
		/* @__PURE__ */ p("div", {
			className: `py-data-grid-table py-density-${A}`,
			children: /* @__PURE__ */ p(e, {
				...h,
				stickyHeader: h.stickyHeader !== !1,
				quickSearch: h.quickSearch,
				storeOptions: F,
				onDataChange: D,
				ref: _,
				tableRef: T
			})
		}),
		z && /* @__PURE__ */ p(P, {
			...M,
			ref: C
		})
	] });
}
//#endregion
export { h as GridX };
