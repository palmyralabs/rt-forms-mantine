import { getErrorAdornment as e, getFieldLabel as t, useErrorVariant as n } from "./util.js";
import { NumberInput as r } from "@mantine/core";
import { FieldDecorator as i, getFieldHandler as a, useFieldManager as o } from "@palmyralabs/rt-forms";
import { useImperativeHandle as s, useRef as c } from "react";
import { Fragment as l, jsx as u } from "react/jsx-runtime";
//#region src/palmyra/mantine/form/MantineNumberField.tsx
function d(d) {
	let f = o(d.attribute, d), { getError: p, getValue: m, setValue: h, mutateOptions: g, refreshError: _ } = f, v = p(), y = c(null), b = d.variant || "default";
	var x = m();
	s(d.ref, () => ({
		...a(f),
		focus() {
			y.current.focus();
		}
	}), [f]);
	var S = f.getFieldProps();
	S.onChange = (e) => {
		d.readOnly || (h(e), d.onChange && d.onChange(e));
	}, S.onBlur = (e) => {
		d.onBlur && d.onBlur(e);
	};
	let C = n(d), w = e(C, v, S.rightSection);
	return /* @__PURE__ */ u(l, { children: !g.visible && /* @__PURE__ */ u(i, {
		label: t(d),
		customContainerClass: d.customContainerClass,
		colspan: d.colspan,
		customFieldClass: d.customFieldClass,
		customLabelClass: d.customLabelClass,
		children: /* @__PURE__ */ u(r, {
			defaultValue: d.defaultValue,
			label: d.label,
			variant: b,
			ref: y,
			...S,
			placeholder: d.placeholder,
			value: x,
			error: w.error,
			rightSection: w.rightSection
		})
	}) });
}
//#endregion
export { d as MantineNumberField };
