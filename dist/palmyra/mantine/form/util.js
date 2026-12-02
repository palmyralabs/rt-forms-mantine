import { f as e } from "../../../chunks/fi.js";
import { Group as t, ThemeIcon as n, Tooltip as r } from "@mantine/core";
import { Fragment as i, jsx as a, jsxs as o } from "react/jsx-runtime";
import '../../../assets/util.css';//#region src/palmyra/mantine/form/util.tsx
var s = (i) => {
	let s = i.label;
	return s == null || !i.labelInfo ? s : /* @__PURE__ */ o(t, {
		gap: 4,
		wrap: "nowrap",
		component: "span",
		display: "inline-flex",
		children: [/* @__PURE__ */ a("span", { children: s }), /* @__PURE__ */ a(r, {
			label: i.labelInfo,
			multiline: !0,
			w: 220,
			withArrow: !0,
			events: {
				hover: !0,
				focus: !0,
				touch: !0
			},
			children: /* @__PURE__ */ a(n, {
				size: 14,
				radius: "xl",
				variant: "light",
				color: "gray",
				className: "py-field-info-icon",
				children: /* @__PURE__ */ a(e, { size: 10 })
			})
		})]
	});
}, c = (e) => e.required && e.title ? /* @__PURE__ */ a(i, { children: /* @__PURE__ */ o("div", {
	style: {
		display: "flex",
		alignItems: "center",
		gap: "3px"
	},
	children: [e.title, /* @__PURE__ */ a("span", {
		style: { color: "red" },
		children: "*"
	})]
}) }) : e.title, l = (e) => typeof e == "number" ? e + "" : e;
//#endregion
export { c as getFieldLabel, s as getLabelNode, l as keyToString };
