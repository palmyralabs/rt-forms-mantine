import { n as e } from "../../../chunks/md.js";
import { Button as t, Indicator as n, Popover as r } from "@mantine/core";
import { useImperativeHandle as i, useState as a } from "react";
import { Fragment as o, jsx as s, jsxs as c } from "react/jsx-runtime";
import '../../../assets/DropdownButton.css';//#region src/palmyra/mantine/widget/DropdownButton.tsx
function l(l) {
	let [u, d] = a(!1), f = l.className || "py-dropdown-button";
	i(l.ref, () => ({
		open() {
			d(!0);
		},
		close() {
			d(!1);
		}
	}), []);
	let p = l.PrefixAdornment || /* @__PURE__ */ s(o, {}), m = /* @__PURE__ */ s(e, { className: `py-dropdown-button-arrow ${u ? "open" : ""} ` });
	return /* @__PURE__ */ s(o, { children: /* @__PURE__ */ c(r, {
		withArrow: !0,
		shadow: "md",
		position: "bottom-end",
		width: l.width,
		opened: u,
		onChange: () => {
			d(!u);
		},
		children: [/* @__PURE__ */ s(r.Target, { children: /* @__PURE__ */ s(n, {
			inline: !0,
			processing: !0,
			color: "red",
			size: 12,
			disabled: !l?.hasFilter,
			withBorder: !0,
			...l?.indicatorProps,
			children: /* @__PURE__ */ s(t, {
				className: f,
				disabled: l.disabled,
				fullWidth: !1,
				rightSection: m,
				leftSection: p,
				onClick: () => d(!u),
				children: /* @__PURE__ */ s("span", { children: l.title })
			})
		}) }), /* @__PURE__ */ s(r.Dropdown, {
			className: "py-popover-dropdown",
			children: l.children
		})]
	}) });
}
//#endregion
export { l as DropdownButton };
