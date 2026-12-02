import { i as e, r as t } from "../../../../chunks/lu.js";
import { ActionIcon as n, CopyButton as r, Tooltip as i } from "@mantine/core";
import { Fragment as a, jsx as o, jsxs as s } from "react/jsx-runtime";
import '../../../../assets/CopyableValue.css';//#region src/palmyra/mantine/form/view/CopyableValue.tsx
var c = ({ value: c, copyable: l, children: u }) => !l || c == null || c === "" ? /* @__PURE__ */ o(a, { children: u }) : /* @__PURE__ */ s("span", {
	className: "py-copyable",
	children: [/* @__PURE__ */ o("span", {
		className: "py-copyable-value",
		children: u
	}), /* @__PURE__ */ o(r, {
		value: String(c),
		timeout: 1500,
		children: ({ copied: r, copy: a }) => /* @__PURE__ */ o(i, {
			label: r ? "Copied" : "Copy",
			withArrow: !0,
			events: {
				hover: !0,
				focus: !1,
				touch: !0
			},
			children: /* @__PURE__ */ o(n, {
				size: "sm",
				variant: "subtle",
				color: r ? "teal" : "gray",
				className: "py-copyable-btn",
				onClick: a,
				"aria-label": "Copy value",
				children: o(r ? t : e, { size: 14 })
			})
		})
	})]
});
//#endregion
export { c as CopyableValue };
