import { ApiDataTable as e } from "./base/ApiDataTable.js";
import { n as t } from "../../../chunks/tb.js";
import { FilterForm as n } from "./plugins/filter/FilterForm.js";
import { SelectablePagination as r } from "./plugins/pagination/SelectablePagination.js";
import { useGridFilter as i } from "./base/useGridFilter.js";
import { n as a } from "../../../chunks/InfoTooltip.js";
import { DropdownButton as o } from "../widget/DropdownButton.js";
import { buildFetchFailureStoreOptions as s } from "./util/buildFetchFailureHook.js";
import { useMemo as c, useRef as l } from "react";
import { Fragment as u, jsx as d, jsxs as f } from "react/jsx-runtime";
import '../../../assets/GridX.css';//#region src/palmyra/mantine/grid/GridX.tsx
function p(p) {
	let m = l(null), h = p.ref ?? m;
	i(h, p.filter);
	let g = l(null), _ = l(null), v = l(null), y = p.topic || c(() => "id" + Math.random(), []), b = (e, t) => {
		if ([g, _].forEach((e) => {
			if (e.current && e.current.refresh) try {
				e.current.refresh();
			} catch (e) {
				console.error(e);
			}
		}), p.onDataChange) try {
			p.onDataChange(e, t);
		} catch (e) {
			console.error(e);
		}
	}, x = p.pagination?.ignoreSinglePage, S = {
		...p.DataGridControlProps,
		queryRef: h,
		columns: p.columns,
		getPluginOptions: p.getPluginOptions,
		pageSize: p.pageSize,
		quickSearch: p.quickSearch,
		topic: y,
		ignoreSinglePage: x
	};
	S.tableRef = v, S.paginationOptions = p.paginationOptions;
	let C = p.DataGridControls || ((e) => /* @__PURE__ */ d(u, { children: /* @__PURE__ */ d(o, {
		title: "Filter",
		PrefixAdornment: /* @__PURE__ */ d(t, {}),
		children: /* @__PURE__ */ d(n, { ...e })
	}) })), w = p.DataGridPagination || r, T = c(() => s(p.onFetchFailure, p.storeOptions), [p.onFetchFailure, p.storeOptions]), E = p.paginationPosition || "bottom", D = E === "top" || E === "both", O = E === "bottom" || E === "both";
	return /* @__PURE__ */ f(u, { children: [
		/* @__PURE__ */ f("div", {
			className: "py-datagrid-header",
			children: [/* @__PURE__ */ d("div", {
				className: "py-datagrid-header-right-container",
				children: /* @__PURE__ */ d("div", {
					className: "py-datagrid-title",
					children: a(p.title)
				})
			}), /* @__PURE__ */ d("div", {
				className: "py-datagrid-header-left-container",
				children: /* @__PURE__ */ d(C, { ...S })
			})]
		}),
		D && /* @__PURE__ */ d(w, {
			...S,
			ref: _
		}),
		/* @__PURE__ */ d("div", {
			className: "py-data-grid-table",
			children: /* @__PURE__ */ d(e, {
				...p,
				storeOptions: T,
				onDataChange: b,
				ref: h,
				tableRef: v
			})
		}),
		O && /* @__PURE__ */ d(w, {
			...S,
			ref: g
		})
	] });
}
//#endregion
export { p as GridX };
