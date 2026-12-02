import { getFieldLabel as e } from "./util.js";
import { NumberPickerInput as t } from "./internal/NumberPickerInput.js";
import { FieldDecorator as n, getFieldHandler as r, useFieldManager as i } from "@palmyralabs/rt-forms";
import { useImperativeHandle as a } from "react";
import { Fragment as o, jsx as s } from "react/jsx-runtime";
//#region src/palmyra/mantine/form/MantineNumberPickerInput.tsx
function c(c) {
	let l = i(c.attribute, c), { getError: u, getValue: d, setValue: f, mutateOptions: p, refreshError: m } = l, h = u(), g = c.variant || "default";
	var _ = d();
	a(c.ref, () => ({
		...r(l),
		focus() {}
	}), [l]);
	var v = l.getFieldProps();
	return v.onChange = (e) => {
		f(e);
	}, v.onBlur = (e) => {
		c.onBlur && c.onBlur(e);
	}, /* @__PURE__ */ s(o, { children: !p.visible && /* @__PURE__ */ s(n, {
		label: e(c),
		customContainerClass: c.customContainerClass,
		colspan: c.colspan,
		customFieldClass: c.customFieldClass,
		customLabelClass: c.customLabelClass,
		children: /* @__PURE__ */ s(t, {
			defaultValue: c.defaultValue,
			label: c.label,
			variant: g,
			...v,
			placeholder: c.placeholder,
			value: _,
			error: h.message
		})
	}) });
}
//#endregion
export { c as MantineNumberPickerInput };
