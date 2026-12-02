import { QuickSearch as e } from "./QuickSearch.js";
import { FilterButton as t } from "./FilterButton.js";
import { NewButton as n } from "./ActionButton.js";
import { ExportDataButton as r } from "./ExportDataButton.js";
import { ColumnChooserButton as i } from "./ColumnChooserButton.js";
import { Fragment as a, jsx as o, jsxs as s } from "react/jsx-runtime";
//#region src/palmyra/mantine/grid/controls/DataGridDefaultControls.tsx
var c = (c) => {
	let { getPluginOptions: l, ...u } = c, d = l ? l() : {}, f = d.columnChooser || {}, p = f.visible !== !1 && Array.isArray(u.columns) && u.columns.length > 0;
	return /* @__PURE__ */ s(a, { children: [
		u.quickSearch && /* @__PURE__ */ o(e, {
			width: "200",
			queryRef: u.queryRef,
			columns: u.columns,
			...d.quickSearch
		}),
		/* @__PURE__ */ o(t, { ...u }),
		p && /* @__PURE__ */ o(i, {
			columns: u.columns,
			tableRef: u.tableRef,
			title: f.title,
			ungroupedLabel: f.ungroupedLabel,
			width: f.width
		}),
		/* @__PURE__ */ o(n, {
			label: "Add",
			topic: u.topic,
			...d.add
		}),
		/* @__PURE__ */ o(r, {
			exportOption: { csv: "CSV" },
			visible: d.export?.visible,
			disabled: d.export?.disabled,
			queryRef: u.queryRef,
			...d.export
		})
	] });
};
//#endregion
export { c as DataGridDefaultControls };
