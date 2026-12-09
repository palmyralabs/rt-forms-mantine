import { n as e, r as t, t as n } from "../../../../chunks/tb.js";
import { DropdownButton as r } from "../../widget/DropdownButton.js";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
import '../../../../assets/DensityButton.css';//#region src/palmyra/mantine/grid/controls/DensityButton.tsx
var o = [
	{
		value: "compact",
		label: "Compact",
		icon: /* @__PURE__ */ i(t, {})
	},
	{
		value: "standard",
		label: "Standard",
		icon: /* @__PURE__ */ i(e, {})
	},
	{
		value: "comfortable",
		label: "Comfortable",
		icon: /* @__PURE__ */ i(n, {})
	}
], s = (t) => {
	let { density: n, setDensity: s } = t;
	return /* @__PURE__ */ i(r, {
		title: t.title || "Density",
		disabled: t.disabled,
		className: "py-density-button",
		PrefixAdornment: /* @__PURE__ */ i(e, { className: "py-density-button-icon" }),
		children: /* @__PURE__ */ i("div", {
			className: "py-density-menu",
			children: o.map((e) => /* @__PURE__ */ a("button", {
				type: "button",
				className: `py-density-menu-item${n === e.value ? " py-density-menu-item-active" : ""}`,
				onClick: () => s(e.value),
				children: [/* @__PURE__ */ i("span", {
					className: "py-density-menu-item-icon",
					children: e.icon
				}), /* @__PURE__ */ i("span", { children: e.label })]
			}, e.value))
		})
	});
};
//#endregion
export { s as DensityButton };
