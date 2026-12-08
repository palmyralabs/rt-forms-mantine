import { y as e } from "../../../chunks/fi.js";
import { Autocomplete as t, Button as n } from "@mantine/core";
import { jsx as r } from "react/jsx-runtime";
//#region src/palmyra/mantine/form/SmartLookup.tsx
var i = "__add__", a = (function(a) {
	let o = a.value || "", s = a.data || [], { onValueChange: c, getOptionKey: l, getOptionValue: u, getOptionLabel: d, renderOption: f, addText: p, addLabel: m, onAddClick: h, noOptionsLabel: g, clearable: _, ...v } = a, y = (e) => d ? d(e) : u(e) + "", b = !s || s.length === 0, x = typeof g == "function" ? g(o) : g || "--No options available--", S = {}, C = !!p && s.some((e) => y(e) === p), w = !!p && !C, T = w ? [{
		label: m || `Add "${p}"`,
		value: i,
		disabled: !1
	}] : [], E = s.map((e) => {
		let t = l(e) + "";
		return S[t] = e, {
			label: y(e),
			value: t,
			disabled: e?.disabled || !1
		};
	}), D = b && !w ? [{
		label: x,
		value: "__empty__",
		inputValue: o,
		disabled: !f
	}] : [...E, ...T], O = {
		onChange: (e) => {
			if (w && e === T[0].label) return;
			let t = s.find((t) => e == y(t));
			t ? c(t, e) : a.onChange && a.onChange(e);
		},
		onOptionSubmit: (e) => {
			e === i && h && h(p || "");
		}
	}, k = (t) => t.option.value === i ? /* @__PURE__ */ r(n, {
		variant: "light",
		size: "xs",
		fullWidth: !0,
		leftSection: /* @__PURE__ */ r(e, { size: 14 }),
		children: t.option.label
	}) : f && S[t.option.value] ? f(S[t.option.value], t.option) : t.option.label;
	return /* @__PURE__ */ r(t, {
		...v,
		comboboxProps: {
			withinPortal: !0,
			zIndex: 1e4,
			...v.comboboxProps
		},
		filter: ({ options: e }) => e,
		data: D,
		renderOption: k,
		dropdownOpened: a.dropdownOpened,
		value: o,
		...O
	});
});
//#endregion
export { a as SmartLookup };
