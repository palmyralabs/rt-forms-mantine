import e from "./base/BaseTable.js";
import { EmptyChildTable as t, NoopGridCustomizer as n, generateColumns as r } from "@palmyralabs/rt-forms";
import { jsx as i } from "react/jsx-runtime";
//#region src/palmyra/mantine/grid/StaticGrid.tsx
function a(a) {
	let { columns: o, EmptyChild: s } = a, c = s || t, l = a.customizer || n, u = (o || []).filter((e) => !e.hideColumn), d = r(u, l), f = a.onRowClick ? (e) => {
		a.onRowClick(e);
	} : () => {}, p = a.rowData;
	return /* @__PURE__ */ i(e, {
		columnDefs: d,
		EmptyChild: c,
		customizer: l,
		rowData: p,
		onRowClick: f,
		onColumnSort: a.setSortColumns,
		tableOptions: a.tableOptions,
		onTableReady: a.onTableReady
	});
}
//#endregion
export { a as StaticGrid };
