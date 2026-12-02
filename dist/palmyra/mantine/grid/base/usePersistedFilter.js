import { getPersistedGridFilter as e, stripWildcards as t } from "./gridPersistence.js";
import { useState as n } from "react";
//#region src/palmyra/mantine/grid/base/usePersistedFilter.ts
var r = (e) => {
	let n = {};
	return Object.keys(e || {}).forEach((r) => {
		let i = e[r];
		n[r] = typeof i == "string" ? t(i) : i;
	}), n;
}, i = (t, i = r, a) => {
	let [o] = n(() => {
		let n = e(t, a);
		return {
			filter: n,
			formData: i(n)
		};
	});
	return o;
};
//#endregion
export { i as useGridPersistedFilter };
