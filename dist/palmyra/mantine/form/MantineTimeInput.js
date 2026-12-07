import { getErrorAdornment as e, getFieldLabel as t, useErrorVariant as n } from "./util.js";
import { FieldDecorator as r, getFieldHandler as i, useFieldManager as a } from "@palmyralabs/rt-forms";
import { useImperativeHandle as o, useRef as s } from "react";
import { Fragment as c, jsx as l } from "react/jsx-runtime";
import { TimeInput as u } from "@mantine/dates";
//#region src/palmyra/mantine/form/MantineTimeInput.tsx
function d(d) {
	let f = a(d.attribute, d), { getError: p, getValue: m, setValue: h, mutateOptions: g, refreshError: _ } = f, v = p(), y = s(null), b = m();
	o(d.ref, () => ({
		...i(f),
		focus() {
			y.current.focus();
		},
		setCurrent() {}
	}), [f]);
	var { serverPattern: x, ...S } = f.getFieldProps();
	S.onChange = (e) => {
		d.readOnly || (h(e.target.value), d.onChange && d.onChange(e));
	}, S.onBlur = (e) => {
		d.onBlur && d.onBlur(e);
	};
	let C = n(d), w = e(C, v, S.rightSection);
	return /* @__PURE__ */ l(c, { children: !g.visible && /* @__PURE__ */ l(r, {
		label: t(d),
		customContainerClass: d.customContainerClass,
		colspan: d.colspan,
		customFieldClass: d.customFieldClass,
		customLabelClass: d.customLabelClass,
		children: /* @__PURE__ */ l(u, {
			...S,
			value: b,
			type: d.type,
			error: w.error,
			rightSection: w.rightSection
		})
	}) });
}
//#endregion
export { d as MantineTimeInput };
