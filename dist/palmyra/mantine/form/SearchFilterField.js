import { t as e } from "../../../chunks/md.js";
import { r as t } from "../../../chunks/bi.js";
import { MantineTextField as n } from "./MantineTextField.js";
import { Transition as r } from "@mantine/core";
import { useRef as i } from "react";
import { jsx as a } from "react/jsx-runtime";
import '../../../assets/SearchFilterField.css';//#region src/palmyra/mantine/form/SearchFilterField.tsx
var o = (o) => {
	let { attribute: s, placeholder: c, filter: l, setFilter: u, handleFilterChange: d, filterType: f = "text", clearable: p = !0, leftIcon: m, minChars: h = 0, size: g, variant: _, className: v, onClear: y } = o, b = i(null), x = () => {
		b.current?.setValue && b.current.setValue(""), u((e) => ({
			...e,
			[s]: ""
		})), y?.();
	}, S = (e) => {
		let t = e?.target?.value ?? "";
		h > 0 && t.length > 0 && t.length < h || d(s, f)(e);
	}, C = p && !!l?.[s];
	return /* @__PURE__ */ a(n, {
		attribute: s,
		className: "py-search-filter-field" + (v ? " " + v : ""),
		placeholder: c || "Search",
		ref: b,
		size: g,
		variant: _,
		leftSection: m ?? /* @__PURE__ */ a(t, { size: 18 }),
		onChange: S,
		rightSection: /* @__PURE__ */ a(r, {
			mounted: C,
			transition: "slide-left",
			duration: 100,
			timingFunction: "ease",
			children: (t) => /* @__PURE__ */ a("div", {
				style: t,
				children: /* @__PURE__ */ a(e, {
					className: "py-search-filter-clear",
					"aria-label": "Clear search",
					onClick: x
				})
			})
		})
	});
};
//#endregion
export { o as SearchFilterField };
