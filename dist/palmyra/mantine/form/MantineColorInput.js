import { getFieldLabel as e } from "./util.js";
import { ColorInput as t } from "@mantine/core";
import { FieldDecorator as n, getFieldHandler as r, useFieldManager as i } from "@palmyralabs/rt-forms";
import { useImperativeHandle as a, useRef as o } from "react";
import { Fragment as s, jsx as c } from "react/jsx-runtime";
//#region src/palmyra/mantine/form/MantineColorInput.tsx
function l(l) {
	let u = i(l.attribute, l), { getError: d, getValue: f, setValue: p, mutateOptions: m, refreshError: h } = u, g = d(), _ = o(null), v = l.variant || "default";
	a(l.ref, () => ({
		...r(u),
		focus() {
			_.current.focus();
		}
	}), [u]);
	var y = u.getFieldProps();
	y.onChange = (e) => {
		l.readOnly || (p(e), l.onChange && l.onChange(e));
	}, y.onBlur = (e) => {
		l.onBlur && l.onBlur(e);
	};
	let b = f();
	return /* @__PURE__ */ c(s, { children: !m.visible && /* @__PURE__ */ c(n, {
		label: e(l),
		customContainerClass: l.customContainerClass,
		colspan: l.colspan,
		customFieldClass: l.customFieldClass,
		customLabelClass: l.customLabelClass,
		children: /* @__PURE__ */ c(t, {
			label: l.label,
			variant: v,
			ref: _,
			...y,
			value: b,
			placeholder: l.placeholder,
			error: g.message
		})
	}) });
}
//#endregion
export { l as MantineColorInput };
