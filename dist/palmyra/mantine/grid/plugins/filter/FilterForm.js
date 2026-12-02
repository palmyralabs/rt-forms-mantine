import { n as e, r as t } from "../../../../../chunks/tb.js";
import n from "./FieldGenerator.js";
import { Button as r } from "@mantine/core";
import { FieldGroupContainer as i, PalmyraForm as a, convertToField as o } from "@palmyralabs/rt-forms";
import { useRef as s } from "react";
import { jsx as c, jsxs as l } from "react/jsx-runtime";
import { setValueByKey as u } from "@palmyralabs/ts-utils";
import '../../../../../assets/FilterForm.css';//#region src/palmyra/mantine/grid/plugins/filter/FilterForm.tsx
var d = (d) => {
	let f = d.queryRef.current.getCurrentFilter() || {}, p = s(null), m = d.defaultFilter || {}, h = o(d.columns), g = () => h.map((e, t) => n(e, e.label)), _ = d.onClose || ((e) => {});
	Object.keys(m || {}).map((e) => {
		let t = m[e];
		u(e, f, t);
	});
	let v = (e) => {
		d.queryRef.current ? (d.queryRef.current.setFilter(e), _(e)) : console.warn("Query reference not found");
	}, y = () => {
		v({});
	}, b = () => {
		let e = p.current.getData();
		var t = {};
		Object.entries(e).map(([e, n]) => {
			n && n != "" && (t[e] = n);
		}), v && v(t);
	}, x = d.column || 2;
	return /* @__PURE__ */ l("div", {
		onMouseDown: (e) => e.stopPropagation(),
		className: "filter-container",
		children: [/* @__PURE__ */ c("div", {
			className: "filter-form-scroll",
			children: /* @__PURE__ */ c(a, {
				formData: f,
				ref: p,
				children: /* @__PURE__ */ c(i, {
					columns: x,
					children: g()
				})
			})
		}), /* @__PURE__ */ l("div", {
			className: "py-filter-button-container fixed-buttons",
			children: [/* @__PURE__ */ c(r, {
				className: "py-reset-button",
				onClick: y,
				leftSection: /* @__PURE__ */ c(t, { size: 14 }),
				children: "Reset"
			}), /* @__PURE__ */ c(r, {
				className: "py-filter-button",
				onClick: b,
				leftSection: /* @__PURE__ */ c(e, { size: 14 }),
				children: "Filter"
			})]
		})]
	});
};
//#endregion
export { d as FilterForm };
