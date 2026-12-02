import { Autocomplete as e } from "@mantine/core";
import { useEffect as t, useState as n } from "react";
import { jsx as r } from "react/jsx-runtime";
//#region src/palmyra/mantine/form/internal/ServerLookup.tsx
var i = (function(i) {
	let [a, o] = n(i.value), s = i.data || [], { onValueChange: c, getOptionKey: l, getOptionValue: u, getOptionLabel: d, renderOption: f, ...p } = i;
	t(() => {
		o(i.value);
	}, [i.value]);
	let m = (e) => d ? d(e) : u(e) + "", h = !s || s.length === 0, g = typeof i.noOptionsLabel == "function" ? i.noOptionsLabel(a) : i.noOptionsLabel || "--No options available--", _ = {}, v = h ? [{
		label: g,
		value: "__empty__",
		inputValue: a,
		disabled: !f
	}] : s.map((e) => {
		let t = l(e) + "";
		return _[t] = e, {
			label: m(e),
			value: t,
			disabled: e?.disabled || !1
		};
	}), y = { onChange: (e) => {
		let t = s.find((t) => e == m(t));
		o(e), t ? i.onValueChange(t, e) : i.onChange && i.onChange(e);
	} }, b = f ? (e) => _[e.option.value] ? f(_[e.option.value], e.option) : e.option.label : void 0;
	return /* @__PURE__ */ r(e, {
		...p,
		filter: ({ options: e }) => e,
		data: v,
		renderOption: b,
		dropdownOpened: i.dropdownOpened,
		value: a,
		...y
	});
});
//#endregion
export { i as ServerLookup };
