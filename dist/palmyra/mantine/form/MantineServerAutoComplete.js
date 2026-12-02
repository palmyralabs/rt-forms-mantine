import { getFieldLabel as e } from "./util.js";
import { t } from "../../../chunks/io.js";
import { MantineAutoComplete as n } from "./internal/MantineAutoComplete.js";
import { FieldDecorator as r, getFieldHandler as i, useServerAutoComplete as a } from "@palmyralabs/rt-forms";
import { useImperativeHandle as o, useRef as s } from "react";
import { Fragment as c, jsx as l } from "react/jsx-runtime";
import { delayGenerator as u } from "@palmyralabs/ts-utils";
//#region src/palmyra/mantine/form/MantineServerAutoComplete.tsx
function d(d) {
	let f = u(d.queryOptions.delay || 250), p = s(null), m = a(d.attribute, d), { getError: h, getValue: g, setValue: _, options: v, getFieldProps: y, setSearchText: b, refreshOptions: x, getOptionValue: S } = m, C = h(), w = g() || "";
	o(d.ref, () => ({
		...i(m),
		focus() {
			p.current.focus();
		}
	}), [m]);
	let T = {
		onValueChange: (e, t) => {
			_(t), d.onChange && d.onChange(t, e);
		},
		onChange: (e) => {
			f(b, e), _(e), d.onChange && d.onChange(e);
		},
		onDropdownOpen: () => {
			f(x);
		},
		onDropdownClose: () => {}
	};
	return /* @__PURE__ */ l(c, { children: /* @__PURE__ */ l(r, {
		label: e(d),
		customContainerClass: d.customContainerClass,
		colspan: d.colspan,
		customFieldClass: d.customFieldClass,
		customLabelClass: d.customLabelClass,
		children: /* @__PURE__ */ l(n, {
			readOnly: d.readOnly,
			...y(),
			value: w,
			rightSection: /* @__PURE__ */ l(t, {}),
			data: v,
			getOptionValue: S,
			label: d.label,
			error: C.message,
			...T
		})
	}) });
}
//#endregion
export { d as MantineServerAutoComplete };
