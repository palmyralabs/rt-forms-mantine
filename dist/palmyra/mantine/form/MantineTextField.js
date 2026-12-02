import { getFieldLabel as e, getLabelNode as t } from "./util.js";
import { TextInput as n } from "@mantine/core";
import { FieldDecorator as r, getFieldHandler as i, useFieldManager as a } from "@palmyralabs/rt-forms";
import { useImperativeHandle as o, useRef as s } from "react";
import { Fragment as c, jsx as l } from "react/jsx-runtime";
//#region src/palmyra/mantine/form/MantineTextField.tsx
function u(u) {
	let d = a(u.attribute, u), { getError: f, getValue: p, setValue: m, mutateOptions: h, refreshError: g } = d, _ = f(), v = s(null), y = u.variant || "default";
	o(u.ref, () => ({
		...i(d),
		focus() {
			v.current.focus();
		}
	}), [d]);
	var b = d.getFieldProps();
	b.onChange = (e) => {
		u.readOnly || (m(e.target.value), u.onChange && u.onChange(e));
	}, b.onBlur = (e) => {
		u.onBlur && u.onBlur(e);
	}, delete b.labelInfo;
	let x = p();
	return /* @__PURE__ */ l(c, { children: !h.visible && /* @__PURE__ */ l(r, {
		label: e(u),
		customContainerClass: u.customContainerClass,
		colspan: u.colspan,
		customFieldClass: u.customFieldClass,
		customLabelClass: u.customLabelClass,
		children: /* @__PURE__ */ l(n, {
			variant: y,
			ref: v,
			...b,
			label: t(u),
			description: u.description,
			value: x,
			placeholder: u.placeholder,
			error: _.message
		})
	}) });
}
//#endregion
export { u as MantineTextField };
