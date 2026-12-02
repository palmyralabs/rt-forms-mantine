import { r as e } from "../../../../chunks/io.js";
import { TextInput as t, rem as n } from "@mantine/core";
import { useState as r } from "react";
import { Fragment as i, jsx as a, jsxs as o } from "react/jsx-runtime";
//#region src/palmyra/mantine/grid/controls/QuickSearch.tsx
var s = (s) => {
	let { width: c, queryRef: l, ...u } = s, [d, f] = r(""), p = u.visible != 0;
	return /* @__PURE__ */ o(i, { children: [" ", p && /* @__PURE__ */ a(t, {
		value: d,
		rightSection: /* @__PURE__ */ a(e, { style: {
			width: n(18),
			height: n(18)
		} }),
		onChange: (e) => {
			let t = e.target.value;
			f(t), l?.current && (t && t.length > 0 ? l.current.setQuickSearch(t + "*") : l.current.setQuickSearch(null));
		},
		className: "py-dataGrid-search-field",
		placeholder: "Quick Search",
		...u
	})] });
};
//#endregion
export { s as QuickSearch };
