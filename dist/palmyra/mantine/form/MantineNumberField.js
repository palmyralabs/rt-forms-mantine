import { getFieldLabel as e } from "./util.js";
import { NumberInput as t } from "@mantine/core";
import { FieldDecorator as n, getFieldHandler as r, useFieldManager as i } from "@palmyralabs/rt-forms";
import { useImperativeHandle as a, useRef as o } from "react";
import { Fragment as s, jsx as c } from "react/jsx-runtime";
//#region src/palmyra/mantine/form/MantineNumberField.tsx
function l(l) {
	let u = i(l.attribute, l), { getError: d, getValue: f, setValue: p, mutateOptions: m, refreshError: h } = u, g = d(), _ = o(null), v = l.variant || "default";
	var y = f();
	a(l.ref, () => ({
		...r(u),
		focus() {
			_.current.focus();
		}
	}), [u]);
	var b = u.getFieldProps();
	return b.onChange = (e) => {
		l.readOnly || (p(e), l.onChange && l.onChange(e));
	}, b.onBlur = (e) => {
		l.onBlur && l.onBlur(e);
	}, /* @__PURE__ */ c(s, { children: !m.visible && /* @__PURE__ */ c(n, {
		label: e(l),
		customContainerClass: l.customContainerClass,
		colspan: l.colspan,
		customFieldClass: l.customFieldClass,
		customLabelClass: l.customLabelClass,
		children: /* @__PURE__ */ c(t, {
			defaultValue: l.defaultValue,
			label: l.label,
			variant: v,
			ref: _,
			...b,
			placeholder: l.placeholder,
			value: y,
			error: g.message
		})
	}) });
}
//#endregion
export { l as MantineNumberField };
