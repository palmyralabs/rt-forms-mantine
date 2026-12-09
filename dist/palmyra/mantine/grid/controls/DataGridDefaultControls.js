import { NewButton as e } from "./ActionButton.js";
import { ColumnChooserButton as t } from "./ColumnChooserButton.js";
import { DensityButton as n } from "./DensityButton.js";
import { ExportDataButton as r } from "./ExportDataButton.js";
import { FilterButton as i } from "./FilterButton.js";
import { QuickSearch as a } from "./QuickSearch.js";
import { Fragment as o, jsx as s, jsxs as c } from "react/jsx-runtime";
//#region src/palmyra/mantine/grid/controls/DataGridDefaultControls.tsx
var l = (l) => {
	let { getPluginOptions: u } = l, d = l, f = u ? u() : {}, p = f.columnChooser || {}, m = p.visible !== !1 && Array.isArray(d.columns) && d.columns.length > 0, h = (f.filter || {}).visible !== !1, g = f?.filterField, _ = f.density || {}, v = _.visible === !0 && typeof d.setDensity == "function";
	return /* @__PURE__ */ c(o, { children: [
		(d.quickSearch || f.quickSearch?.visible) && /* @__PURE__ */ s(a, {
			width: "200",
			queryRef: d.queryRef,
			columns: d.columns,
			...f.quickSearch,
			attribute: typeof d.quickSearch == "string" ? d.quickSearch : void 0,
			filterController: d.filterController
		}),
		g && /* @__PURE__ */ s("div", {
			className: "flex items-center gap-1.5",
			children: g
		}),
		h && /* @__PURE__ */ s(i, { ...d }),
		m && /* @__PURE__ */ s(t, {
			columns: d.columns,
			tableRef: d.tableRef,
			title: p.title,
			ungroupedLabel: p.ungroupedLabel,
			width: p.width
		}),
		v && /* @__PURE__ */ s(n, {
			density: d.density,
			setDensity: d.setDensity,
			title: _.title,
			disabled: _.disabled
		}),
		/* @__PURE__ */ s(e, {
			label: "Add",
			topic: d.topic,
			...f.add
		}),
		/* @__PURE__ */ s(r, {
			queryRef: d.queryRef,
			...f.export,
			exportOption: { csv: "CSV" },
			visible: f.export?.visible,
			disabled: f.export?.disabled
		})
	] });
};
//#endregion
export { l as DataGridDefaultControls };
