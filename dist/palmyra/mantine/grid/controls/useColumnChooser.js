import { useMemo as e, useState as t } from "react";
//#region src/palmyra/mantine/grid/controls/useColumnChooser.ts
var n = (e) => e.name ? e.name : e.attribute, r = (n, r) => {
	let i = e(() => {
		let e = {};
		return (r?.defaultHidden || []).forEach((t) => {
			e[t] = !1;
		}), e;
	}, []), [a, o] = t(i);
	return {
		columnVisibility: a,
		setColumnVisibility: o,
		columnChooserProps: {
			columns: n,
			visibility: a,
			onVisibilityChange: o
		}
	};
};
//#endregion
export { n as getColumnId, r as useColumnChooser };
