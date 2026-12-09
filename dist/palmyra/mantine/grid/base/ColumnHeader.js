import { n as e, t } from "../../../../chunks/lu.js";
import { Table as n } from "@mantine/core";
import { useSortColumn as r } from "@palmyralabs/rt-forms";
import { useEffect as i } from "react";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
import '../../../../assets/ColumnHeader.css';//#region src/palmyra/mantine/grid/base/ColumnHeader.tsx
var s = ({ header: s, children: c, sortMode: l, onSortChange: u, resizeEnabled: d, pinStyle: f, pinClassName: p }) => {
	let m = s.column.columnDef.meta?.attribute || s.id, h = s.column.columnDef.meta?.columnDef || {}, g = !!h.disableColumn, _ = !!d && h.enableResizing === !0 && !g && (!s.column.getCanResize || s.column.getCanResize()), v = !s.column.columnDef.enableSorting || g, y = d ? s.getSize() : h.width, b = y != null && y !== "" && y !== "auto", x = {
		width: y || "auto",
		position: "relative"
	};
	b && (x.minWidth = y), f && Object.assign(x, f);
	let S = p || "", { sortColumn: C, order: w, sortOrder: T } = r({
		sortDisabled: v,
		onSortChange: u,
		initMode: l
	});
	i(() => {
		u(m, w);
	}, [w]);
	let E = "py-dataGrid-header-text" + (s.column.columnDef.meta?.columnDef?.type === "number" ? " py-dataGrid-header-text-type-number" : "") + (g ? " py-dataGrid-header-text-disabled" : ""), D = _ ? /* @__PURE__ */ a("div", {
		className: "py-grid-resizer" + (s.column.getIsResizing() ? " py-grid-resizer-active" : ""),
		onMouseDown: s.getResizeHandler(),
		onTouchStart: s.getResizeHandler(),
		onClick: (e) => e.stopPropagation(),
		onDoubleClick: (e) => {
			e.stopPropagation(), s.column.resetSize();
		},
		title: "Double-click to reset width"
	}) : null;
	return s.column.columnDef.columns ? /* @__PURE__ */ o(n.Td, {
		className: "py-baseGrid-header-cell py-baseGrid-header-group-cell" + S,
		colSpan: s.colSpan,
		style: x,
		children: [/* @__PURE__ */ a("div", {
			className: E + " py-dataGrid-header-text-group",
			children: c
		}), D]
	}, s.id) : /* @__PURE__ */ o(n.Td, {
		colSpan: s.colSpan,
		className: "py-baseGrid-header-cell" + S,
		style: x,
		children: [/* @__PURE__ */ o("div", {
			className: E,
			onClick: () => {
				g || C();
			},
			children: [c, T === "asc" ? /* @__PURE__ */ a(e, { className: "py-baseGrid-header-sort-icon" }) : T === "desc" ? /* @__PURE__ */ a(t, { className: "py-baseGrid-header-sort-icon" }) : null]
		}), D]
	}, s.id);
};
//#endregion
export { s as default };
