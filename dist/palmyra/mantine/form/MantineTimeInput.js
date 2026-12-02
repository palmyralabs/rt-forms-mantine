import { getFieldLabel as e } from "./util.js";
import { FieldDecorator as t, getFieldHandler as n, useFieldManager as r } from "@palmyralabs/rt-forms";
import { useImperativeHandle as i, useRef as a } from "react";
import { Fragment as o, jsx as s } from "react/jsx-runtime";
import { TimeInput as c } from "@mantine/dates";
//#region src/palmyra/mantine/form/MantineTimeInput.tsx
function l(l) {
	let u = r(l.attribute, l), { getError: d, getValue: f, setValue: p, mutateOptions: m, refreshError: h } = u, g = d(), _ = a(null), v = f();
	i(l.ref, () => ({
		...n(u),
		focus() {
			_.current.focus();
		},
		setCurrent() {}
	}), [u]);
	var { serverPattern: y, ...b } = u.getFieldProps();
	return b.onChange = (e) => {
		l.readOnly || (p(e.target.value), l.onChange && l.onChange(e));
	}, b.onBlur = (e) => {
		l.onBlur && l.onBlur(e);
	}, /* @__PURE__ */ s(o, { children: !m.visible && /* @__PURE__ */ s(t, {
		label: e(l),
		customContainerClass: l.customContainerClass,
		colspan: l.colspan,
		customFieldClass: l.customFieldClass,
		customLabelClass: l.customLabelClass,
		children: /* @__PURE__ */ s(c, {
			...b,
			value: v,
			type: l.type,
			error: g.message
		})
	}) });
}
//#endregion
export { l as MantineTimeInput };
