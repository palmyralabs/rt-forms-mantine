import { Autocomplete as e } from "@mantine/core";
import { useEffect as t, useMemo as n, useState as r } from "react";
import { jsx as i } from "react/jsx-runtime";
//#region src/palmyra/mantine/form/internal/MantineAutoComplete.tsx
var a = [], o = (function(o) {
	let [s, c] = r(o.value), l = o.data || a, { onValueChange: u, getOptionValue: d, ...f } = o;
	t(() => {
		c(o.value);
	}, [o.value]);
	let p = n(() => {
		let e = [];
		return l.forEach((t, n) => {
			let r = d(t);
			console.log(r, t), r != null && e.push(r + "");
		}), e;
	}, [l]), m = { onChange: (e) => {
		let t = l.find((t) => e == d(t));
		c(e), t ? o.onValueChange(t, e) : o.onChange && o.onChange(e);
	} };
	return /* @__PURE__ */ i(e, {
		...f,
		data: p,
		value: s,
		...m
	});
});
//#endregion
export { o as MantineAutoComplete };
