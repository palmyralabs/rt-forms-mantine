import { NewButton as e } from "./ActionButton.js";
import { ColumnChooserButton as t } from "./ColumnChooserButton.js";
import { ExportDataButton as n } from "./ExportDataButton.js";
import { FilterButton as r } from "./FilterButton.js";
import { QuickSearch as i } from "./QuickSearch.js";
import { Fragment as a, jsx as o, jsxs as s } from "react/jsx-runtime";
//#region src/palmyra/mantine/grid/controls/DataGridDefaultControls.tsx
var c = (c) => {
	let { getPluginOptions: l, ...u } = c, d = l ? l() : {}, f = d.columnChooser || {}, p = f.visible !== !1 && Array.isArray(u.columns) && u.columns.length > 0, m = (d.filter || {}).visible !== !1, h = d?.filterField;
	return /* @__PURE__ */ s(a, { children: [
		u.quickSearch && /* @__PURE__ */ o(i, {
			width: "200",
			queryRef: u.queryRef,
			columns: u.columns,
			...d.quickSearch,
			attribute: typeof u.quickSearch == "string" ? u.quickSearch : void 0,
			filterController: u.filterController
		}),
		h && /* @__PURE__ */ o("div", {
			className: "flex items-center gap-1.5",
			children: h
		}),
		m && /* @__PURE__ */ o(r, {
			...u,
			getPluginOptions: l,
			filterProps: d?.filter
		}),
		p && /* @__PURE__ */ o(t, {
			columns: u.columns,
			tableRef: u.tableRef,
			title: f.title,
			ungroupedLabel: f.ungroupedLabel,
			width: f.width
		}),
		/* @__PURE__ */ o(e, {
			label: "Add",
			topic: u.topic,
			...d.add
		}),
		/* @__PURE__ */ o(n, {
			queryRef: u.queryRef,
			...d.export,
			exportOption: { csv: "CSV" },
			visible: d.export?.visible,
			disabled: d.export?.disabled
		})
	] });
};
//#endregion
export { c as DataGridDefaultControls };
