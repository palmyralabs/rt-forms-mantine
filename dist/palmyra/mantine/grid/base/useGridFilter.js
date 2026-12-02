import { useEffect as e, useRef as t } from "react";
//#region src/palmyra/mantine/grid/base/useGridFilter.ts
var n = (n, r) => {
	let i = t(!0);
	e(() => {
		if (i.current) {
			i.current = !1;
			return;
		}
		return n();
	}, r);
}, r = (n, r, i) => {
	let a = t(!0), o = "";
	try {
		o = JSON.stringify(r);
	} catch {
		o = String(r);
	}
	e(() => {
		a.current && (a.current = !1, !i?.applyOnMount) || n?.current?.setFilter?.(r);
	}, [o]);
};
//#endregion
export { r as useGridFilter, n as useUpdateEffect };
