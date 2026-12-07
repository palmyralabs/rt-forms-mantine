import { _ as e } from "../../../chunks/fi.js";
import { Autocomplete as t, Button as n } from "@mantine/core";
import { useEffect as r, useState as i } from "react";
import { jsx as a } from "react/jsx-runtime";
//#region src/palmyra/mantine/form/SmartLookup.tsx
var o = "__add__", s = (function(s) {
	let [c, l] = i(s.value), u = s.data || [], { onValueChange: d, getOptionKey: f, getOptionValue: p, getOptionLabel: m, renderOption: h, addText: g, addLabel: _, onAddClick: v, noOptionsLabel: y, ...b } = s;
	r(() => {
		l(s.value);
	}, [s.value]);
	let x = (e) => m ? m(e) : p(e) + "", S = !u || u.length === 0, C = typeof y == "function" ? y(c) : y || "--No options available--", w = {}, T = !!g && u.some((e) => x(e) === g), E = !!g && !T, D = E ? [{
		label: _ || `Add "${g}"`,
		value: o,
		disabled: !1
	}] : [], O = u.map((e) => {
		let t = f(e) + "";
		return w[t] = e, {
			label: x(e),
			value: t,
			disabled: e?.disabled || !1
		};
	}), k = S && !E ? [{
		label: C,
		value: "__empty__",
		inputValue: c,
		disabled: !h
	}] : [...O, ...D], A = {
		onChange: (e) => {
			if (E && e === D[0].label) return;
			let t = u.find((t) => e == x(t));
			l(e), t ? d(t, e) : s.onChange && s.onChange(e);
		},
		onOptionSubmit: (e) => {
			e === o && v && v(g || "");
		}
	}, j = (t) => t.option.value === o ? /* @__PURE__ */ a(n, {
		variant: "light",
		size: "xs",
		fullWidth: !0,
		leftSection: /* @__PURE__ */ a(e, { size: 14 }),
		children: t.option.label
	}) : h && w[t.option.value] ? h(w[t.option.value], t.option) : t.option.label;
	return /* @__PURE__ */ a(t, {
		...b,
		filter: ({ options: e }) => e,
		data: k,
		renderOption: j,
		dropdownOpened: s.dropdownOpened,
		value: c,
		...A
	});
});
//#endregion
export { s as SmartLookup };
