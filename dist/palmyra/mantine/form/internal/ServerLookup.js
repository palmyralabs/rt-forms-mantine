import { Autocomplete as e } from "@mantine/core";
import { jsx as t } from "react/jsx-runtime";
//#region src/palmyra/mantine/form/internal/ServerLookup.tsx
var n = (function(n) {
	let r = n.value || "", i = n.data || [], { onValueChange: a, getOptionKey: o, getOptionValue: s, getOptionLabel: c, renderOption: l, clearable: u, ...d } = n, f = (e) => c ? c(e) : s(e) + "", p = !i || i.length === 0, m = typeof n.noOptionsLabel == "function" ? n.noOptionsLabel(r) : n.noOptionsLabel || "--No options available--", h = {}, g = p ? [{
		label: m,
		value: "__empty__",
		inputValue: r,
		disabled: !l
	}] : i.map((e) => {
		let t = o(e) + "";
		return h[t] = e, {
			label: f(e),
			value: t,
			disabled: e?.disabled || !1
		};
	}), _ = { onChange: (e) => {
		let t = i.find((t) => e == f(t));
		t ? n.onValueChange(t, e) : n.onChange && n.onChange(e);
	} }, v = l ? (e) => h[e.option.value] ? l(h[e.option.value], e.option) : e.option.label : void 0;
	return /* @__PURE__ */ t(e, {
		...d,
		comboboxProps: {
			withinPortal: !0,
			zIndex: 1e4,
			...d.comboboxProps
		},
		filter: ({ options: e }) => e,
		data: g,
		renderOption: v,
		dropdownOpened: n.dropdownOpened,
		value: r,
		..._
	});
});
//#endregion
export { n as ServerLookup };
