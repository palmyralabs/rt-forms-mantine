import { ApiDataTable as e } from "./base/ApiDataTable.js";
import { n as t } from "../../../chunks/tb.js";
import { FilterForm as n } from "./plugins/filter/FilterForm.js";
import { SelectablePagination as r } from "./plugins/pagination/SelectablePagination.js";
import { useFilterGroups as i } from "./base/useFilterGroups.js";
import { n as a } from "../../../chunks/InfoTooltip.js";
import { DropdownButton as o } from "../widget/DropdownButton.js";
import { buildFetchFailureStoreOptions as s } from "./util/buildFetchFailureHook.js";
import { useEffect as c, useMemo as l, useRef as u } from "react";
import { Fragment as d, jsx as f, jsxs as p } from "react/jsx-runtime";
import '../../../assets/GridX.css';//#region src/palmyra/mantine/grid/GridX.tsx
function m(m) {
	let h = u(null), g = m.ref ?? h, _ = i(g, m.filterStrategy);
	m.filterControllerRef && (m.filterControllerRef.current = _);
	let v = l(() => {
		try {
			return JSON.stringify(m.filter);
		} catch {
			return String(m.filter);
		}
	}, [m.filter]), y = u(!0);
	c(() => {
		if (y.current) {
			y.current = !1, _.seedGroup("search", m.filter || {});
			return;
		}
		_.setGroup("search", m.filter || {});
	}, [v]);
	let b = u(!0);
	c(() => {
		if (b.current) {
			b.current = !1;
			return;
		}
		_.apply();
	}, [m.filterStrategy]);
	let x = u(m.onFilterEvent);
	x.current = m.onFilterEvent, c(() => _.subscribe((e) => {
		x.current?.(e);
	}), [_]);
	let S = u(null), C = u(null), w = u(null), T = m.topic || l(() => "id" + Math.random(), []), E = (e, t) => {
		if ([S, C].forEach((e) => {
			if (e.current && e.current.refresh) try {
				e.current.refresh();
			} catch (e) {
				console.error(e);
			}
		}), m.onDataChange) try {
			m.onDataChange(e, t);
		} catch (e) {
			console.error(e);
		}
	}, D = m.pagination?.ignoreSinglePage, O = {
		...m.DataGridControlProps,
		queryRef: g,
		columns: m.columns,
		getPluginOptions: m.getPluginOptions,
		pageSize: m.pageSize,
		quickSearch: m.quickSearch,
		topic: T,
		ignoreSinglePage: D
	};
	O.tableRef = w, O.paginationOptions = m.paginationOptions, O.filterController = _;
	let k = m.DataGridControls || ((e) => /* @__PURE__ */ f(d, { children: /* @__PURE__ */ f(o, {
		title: "Filter",
		PrefixAdornment: /* @__PURE__ */ f(t, {}),
		children: /* @__PURE__ */ f(n, { ...e })
	}) })), A = m.DataGridPagination || r, j = l(() => s(m.onFetchFailure, m.storeOptions), [m.onFetchFailure, m.storeOptions]), M = m.paginationPosition || "bottom", N = M === "top" || M === "both", P = M === "bottom" || M === "both";
	return /* @__PURE__ */ p(d, { children: [
		/* @__PURE__ */ p("div", {
			className: "py-datagrid-header",
			children: [/* @__PURE__ */ f("div", {
				className: "py-datagrid-header-right-container",
				children: /* @__PURE__ */ f("div", {
					className: "py-datagrid-title",
					children: a(m.title)
				})
			}), /* @__PURE__ */ f("div", {
				className: "py-datagrid-header-left-container",
				children: /* @__PURE__ */ f(k, { ...O })
			})]
		}),
		N && /* @__PURE__ */ f(A, {
			...O,
			ref: C
		}),
		/* @__PURE__ */ f("div", {
			className: "py-data-grid-table",
			children: /* @__PURE__ */ f(e, {
				...m,
				stickyHeader: m.stickyHeader !== !1,
				quickSearch: m.quickSearch,
				storeOptions: j,
				onDataChange: E,
				ref: g,
				tableRef: w
			})
		}),
		P && /* @__PURE__ */ f(A, {
			...O,
			ref: S
		})
	] });
}
//#endregion
export { m as GridX };
