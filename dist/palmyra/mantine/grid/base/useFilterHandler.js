import { delayGenerator as e } from "@palmyralabs/ts-utils";
//#region src/palmyra/mantine/grid/base/useFilterHandler.ts
var t = e(300), n = (e) => {
	let n = (t, n) => {
		e((e) => ({
			...e,
			[t]: n
		}));
	};
	return { handleFilterChange: (e, r, i) => (a, o) => {
		let s = "";
		r === "text" ? (s = a?.target?.value || "", typeof s == "string" && s !== "" && (s.endsWith("*") || (s += "*"), s = "*" + s)) : r === "raw" ? s = a?.target?.value || "" : r === "select" ? s = a || "" : r === "lookup" ? s = o?.id || "" : r === "checkbox" && (s = a?.target?.checked || !1), i && (s = i(s, o)), t(() => n(e, s));
	} };
};
//#endregion
export { n as useFilterHandler };
