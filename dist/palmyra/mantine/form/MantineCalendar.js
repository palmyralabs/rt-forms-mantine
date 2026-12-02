import { getFieldLabel as e } from "./util.js";
import { FieldDecorator as t, getFieldHandler as n, useFieldManager as r } from "@palmyralabs/rt-forms";
import { useImperativeHandle as i, useRef as a } from "react";
import { Fragment as o, jsx as s } from "react/jsx-runtime";
import { Calendar as c } from "@mantine/dates";
//#region src/palmyra/mantine/form/MantineCalendar.tsx
function l(l) {
	let u = r(l.attribute, l), { getError: d, getValue: f, setValue: p, mutateOptions: m, refreshError: h } = u, g = d(), _ = a(null);
	i(l.ref, () => ({
		...n(u),
		focus() {
			_.current.focus();
		},
		setCurrent() {}
	}), [u]);
	var v = u.getFieldProps();
	v.onChange = (e) => {
		l.readOnly || (p(e), l.onChange && l.onChange(e));
	}, v.onBlur = h;
	var y;
	return f() != "" && (y = Array.isArray(f()) ? [new Date(f()[0]), new Date(f()[1])] : new Date(f())), /* @__PURE__ */ s(o, { children: !m.visible && /* @__PURE__ */ s(t, {
		label: e(l),
		customContainerClass: l.customContainerClass,
		colspan: l.colspan,
		customFieldClass: l.customFieldClass,
		customLabelClass: l.customLabelClass,
		children: /* @__PURE__ */ s(c, {
			defaultValue: l.defaultValue,
			...v,
			value: y,
			error: g.message
		})
	}) });
}
//#endregion
export { l as MantineCalendar };
