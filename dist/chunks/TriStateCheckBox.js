import { t as e } from "./iconBase.js";
import { t } from "./rx.js";
import { Checkbox as n } from "@mantine/core";
import { useState as r } from "react";
import { Fragment as i, jsx as a } from "react/jsx-runtime";
//#region node_modules/react-icons/io5/index.mjs
function o(t) {
	return e({
		tag: "svg",
		attr: { viewBox: "0 0 512 512" },
		child: [{
			tag: "path",
			attr: {
				fill: "none",
				strokeLinecap: "square",
				strokeMiterlimit: "10",
				strokeWidth: "44",
				d: "M416 128 192 384l-96-96"
			},
			child: []
		}]
	})(t);
}
//#endregion
//#region src/palmyra/mantine/ext/TriStateCheckBox.tsx
var s = (e) => {
	let s = e.value ? e.value : 0, [c, l] = r(s), u = e.checked || o, d = e.unChecked || t, f = () => {
		l((e) => {
			switch (e) {
				case 0: return 1;
				case 1: return -1;
				default: return 0;
			}
		});
	}, p = (e) => {
		switch (c) {
			case 1: return /* @__PURE__ */ a(u, {
				color: "green",
				...e
			});
			case -1: return /* @__PURE__ */ a(d, {
				color: "red",
				...e
			});
			default: return null;
		}
	}, m = c === 1 ? "Pass" : c === -1 ? "Fail" : "";
	return /* @__PURE__ */ a(i, { children: /* @__PURE__ */ a(n, {
		...e,
		icon: p,
		color: e.color || "none",
		indeterminate: c === 0,
		checked: c !== 0,
		value: c,
		onChange: e.onChange || f,
		disabled: e.disabled,
		readOnly: e.readOnly,
		label: e.checkLabel || m
	}) });
};
//#endregion
export { s as t };
