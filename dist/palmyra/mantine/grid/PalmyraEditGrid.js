import { EditableGrid as e } from "./EditableGrid.js";
import { useEffect as t, useRef as n } from "react";
import { jsx as r } from "react/jsx-runtime";
import { topic as i } from "@palmyralabs/ts-utils";
//#region src/palmyra/mantine/grid/PalmyraEditGrid.tsx
function a(a) {
	let o = a.topic, s = n(null), c = a.ref ?? s;
	return t(() => {
		if (o) {
			let e = i.subscribe(o + "/refresh", () => {
				c.current && c.current.refresh();
			}), t = i.subscribe(o + "/filter", (e, t) => {
				c.current && c.current.setFilter(t);
			});
			return () => {
				i.unsubscribe(e), i.unsubscribe(t);
			};
		}
	}, [o]), /* @__PURE__ */ r(e, {
		...a,
		ref: c
	});
}
//#endregion
export { a as PalmyraEditGrid };
