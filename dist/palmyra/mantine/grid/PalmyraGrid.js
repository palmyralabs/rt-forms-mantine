import { GridX as e } from "./GridX.js";
import { useEffect as t, useRef as n } from "react";
import { Fragment as r, jsx as i } from "react/jsx-runtime";
import { topic as a } from "@palmyralabs/ts-utils";
//#region src/palmyra/mantine/grid/PalmyraGrid.tsx
function o(o) {
	let s = o.topic, c = n(null), l = o.ref ?? c;
	return t(() => {
		if (o.topic) {
			let e = a.subscribe(s + "/refresh", () => {
				l.current && l.current.refresh();
			}), t = a.subscribe(s + "/filter", (e, t) => {
				l.current && l.current.setFilter(t);
			});
			return () => {
				a.unsubscribe(e), a.unsubscribe(t);
			};
		}
	}, [s]), /* @__PURE__ */ i(r, { children: /* @__PURE__ */ i(e, {
		...o,
		ref: l
	}) });
}
//#endregion
export { o as PalmyraGrid };
