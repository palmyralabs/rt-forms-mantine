import { getErrorAdornment as e, getFieldLabel as t, useErrorVariant as n } from "./util.js";
import { t as r } from "../../../chunks/io.js";
import { MantineAutoComplete as i } from "./internal/MantineAutoComplete.js";
import { FieldDecorator as a, getFieldHandler as o, useServerAutoComplete as s } from "@palmyralabs/rt-forms";
import { useImperativeHandle as c, useRef as l } from "react";
import { Fragment as u, jsx as d } from "react/jsx-runtime";
import { delayGenerator as f } from "@palmyralabs/ts-utils";
//#region src/palmyra/mantine/form/MantineServerAutoComplete.tsx
function p(p) {
	let m = f(p.queryOptions.delay || 250), h = l(null), g = s(p.attribute, p), { getError: _, getValue: v, setValue: y, options: b, getFieldProps: x, setSearchText: S, refreshOptions: C, getOptionValue: w } = g, T = _(), E = v() || "";
	c(p.ref, () => ({
		...o(g),
		focus() {
			h.current.focus();
		}
	}), [g]);
	let D = {
		onValueChange: (e, t) => {
			y(t), p.onChange && p.onChange(t, e);
		},
		onChange: (e) => {
			m(S, e), y(e), p.onChange && p.onChange(e);
		},
		onDropdownOpen: () => {
			m(C);
		},
		onDropdownClose: () => {}
	}, O = n(p), k = e(O, T, /* @__PURE__ */ d(r, {}));
	return /* @__PURE__ */ d(u, { children: /* @__PURE__ */ d(a, {
		label: t(p),
		customContainerClass: p.customContainerClass,
		colspan: p.colspan,
		customFieldClass: p.customFieldClass,
		customLabelClass: p.customLabelClass,
		children: /* @__PURE__ */ d(i, {
			readOnly: p.readOnly,
			...x(),
			value: E,
			rightSection: k.rightSection,
			data: b,
			getOptionValue: w,
			label: p.label,
			error: k.error,
			...D
		})
	}) });
}
//#endregion
export { p as MantineServerAutoComplete };
