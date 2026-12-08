import { h as e, t } from "../../../chunks/fi.js";
import { Group as n, ThemeIcon as r, Tooltip as i } from "@mantine/core";
import { FormManagerContext as a } from "@palmyralabs/rt-forms";
import { useContext as o } from "react";
import { Fragment as s, jsx as c, jsxs as l } from "react/jsx-runtime";
import '../../../assets/util.css';//#region src/palmyra/mantine/form/util.tsx
var u = (t) => {
	let a = t.label;
	return a == null || !t.labelInfo ? a : /* @__PURE__ */ l(n, {
		gap: 4,
		wrap: "nowrap",
		component: "span",
		display: "inline-flex",
		children: [/* @__PURE__ */ c("span", { children: a }), /* @__PURE__ */ c(i, {
			label: t.labelInfo,
			multiline: !0,
			w: 220,
			withArrow: !0,
			zIndex: 1e4,
			events: {
				hover: !0,
				focus: !0,
				touch: !0
			},
			children: /* @__PURE__ */ c(r, {
				size: 14,
				radius: "xl",
				variant: "light",
				color: "gray",
				className: "py-field-info-icon",
				children: /* @__PURE__ */ c(e, { size: 10 })
			})
		})]
	});
}, d = (e) => e.required && e.title ? /* @__PURE__ */ c(s, { children: /* @__PURE__ */ l("div", {
	style: {
		display: "flex",
		alignItems: "center",
		gap: "3px"
	},
	children: [e.title, /* @__PURE__ */ c("span", {
		style: { color: "red" },
		children: "*"
	})]
}) }) : e.title, f = (e) => typeof e == "number" ? e + "" : e, p = (e) => {
	let t = o(a);
	return e?.errorVariant ?? t?.errorVariant;
}, m = (e, a, o) => {
	let s = a?.message;
	if (e !== "tooltip") return {
		error: s,
		rightSection: o
	};
	if (!s) return {
		error: !1,
		rightSection: o
	};
	let u = /* @__PURE__ */ c(i, {
		label: s,
		multiline: !0,
		w: 220,
		withArrow: !0,
		zIndex: 1e4,
		events: {
			hover: !0,
			focus: !0,
			touch: !0
		},
		children: /* @__PURE__ */ c(r, {
			size: 18,
			radius: "xl",
			variant: "light",
			color: "red",
			className: "py-field-error-icon",
			children: /* @__PURE__ */ c(t, { size: 12 })
		})
	});
	return {
		error: !0,
		rightSection: o ? /* @__PURE__ */ l(n, {
			gap: 4,
			wrap: "nowrap",
			component: "span",
			display: "inline-flex",
			children: [u, o]
		}) : u
	};
};
//#endregion
export { m as getErrorAdornment, d as getFieldLabel, u as getLabelNode, f as keyToString, p as useErrorVariant };
