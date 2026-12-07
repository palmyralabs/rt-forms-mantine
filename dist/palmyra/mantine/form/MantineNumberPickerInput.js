import { getErrorAdornment as e, getFieldLabel as t, useErrorVariant as n } from "./util.js";
import { NumberPickerInput as r } from "./internal/NumberPickerInput.js";
import { FieldDecorator as i, getFieldHandler as a, useFieldManager as o } from "@palmyralabs/rt-forms";
import { useImperativeHandle as s } from "react";
import { Fragment as c, jsx as l } from "react/jsx-runtime";
//#region src/palmyra/mantine/form/MantineNumberPickerInput.tsx
function u(u) {
	let d = o(u.attribute, u), { getError: f, getValue: p, setValue: m, mutateOptions: h, refreshError: g } = d, _ = f(), v = u.variant || "default";
	var y = p();
	s(u.ref, () => ({
		...a(d),
		focus() {}
	}), [d]);
	var b = d.getFieldProps();
	b.onChange = (e) => {
		m(e);
	}, b.onBlur = (e) => {
		u.onBlur && u.onBlur(e);
	};
	let x = n(u), S = e(x, _, b.rightSection);
	return /* @__PURE__ */ l(c, { children: !h.visible && /* @__PURE__ */ l(i, {
		label: t(u),
		customContainerClass: u.customContainerClass,
		colspan: u.colspan,
		customFieldClass: u.customFieldClass,
		customLabelClass: u.customLabelClass,
		children: /* @__PURE__ */ l(r, {
			defaultValue: u.defaultValue,
			label: u.label,
			variant: v,
			...b,
			placeholder: u.placeholder,
			value: y,
			error: S.error,
			rightSection: S.rightSection
		})
	}) });
}
//#endregion
export { u as MantineNumberPickerInput };
