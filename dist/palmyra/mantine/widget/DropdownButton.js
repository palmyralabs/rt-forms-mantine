import { n as e } from "../../../chunks/md.js";
import { Button as t, Popover as n } from "@mantine/core";
import { useImperativeHandle as r, useState as i } from "react";
import { Fragment as a, jsx as o, jsxs as s } from "react/jsx-runtime";
import '../../../assets/DropdownButton.css';//#region src/palmyra/mantine/widget/DropdownButton.tsx
function c(c) {
	let [l, u] = i(!1), d = c.className || "py-dropdown-button";
	r(c.ref, () => ({
		open() {
			u(!0);
		},
		close() {
			u(!1);
		}
	}), []);
	let f = c.PrefixAdornment || /* @__PURE__ */ o(a, {}), p = /* @__PURE__ */ o(e, { className: `py-dropdown-button-arrow ${l ? "open" : ""} ` });
	return /* @__PURE__ */ o(a, { children: /* @__PURE__ */ s(n, {
		withArrow: !0,
		shadow: "md",
		position: "bottom-end",
		width: c.width,
		opened: l,
		onChange: () => {
			u(!l);
		},
		children: [/* @__PURE__ */ o(n.Target, { children: /* @__PURE__ */ o(t, {
			className: d,
			disabled: c.disabled,
			fullWidth: !1,
			rightSection: p,
			leftSection: f,
			onClick: () => u(!l),
			children: /* @__PURE__ */ o("span", { children: c.title })
		}) }), /* @__PURE__ */ o(n.Dropdown, {
			className: "py-popover-dropdown",
			children: c.children
		})]
	}) });
}
//#endregion
export { c as DropdownButton };
