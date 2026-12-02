import { getFieldLabel as e } from "./util.js";
import { Radio as t } from "@mantine/core";
import { FieldDecorator as n, getFieldHandler as r, useFieldManager as i } from "@palmyralabs/rt-forms";
import { useImperativeHandle as a, useRef as o } from "react";
import { Fragment as s, jsx as c } from "react/jsx-runtime";
//#region src/palmyra/mantine/form/MantineRadio.tsx
function l(l) {
	let u = i(l.attribute, l), { getError: d, getValue: f, setValue: p, mutateOptions: m, refreshError: h } = u, g = d(), _ = o(null);
	a(l.ref, () => ({
		...r(u),
		focus() {
			_.current.focus();
		},
		setOptions(e) {},
		getOptions() {}
	}), [u]);
	var v = u.getFieldProps();
	return v.onChange = (e) => {
		l.readOnly || (p(e), l.onChange && l.onChange(e));
	}, v.onBlur = (e) => {
		l.onBlur && l.onBlur(e);
	}, /* @__PURE__ */ c(s, { children: !m.visible && /* @__PURE__ */ c(n, {
		label: e(l),
		customContainerClass: l.customContainerClass,
		colspan: l.colspan,
		customFieldClass: l.customFieldClass,
		customLabelClass: l.customLabelClass,
		children: /* @__PURE__ */ c(t, {
			checked: f(),
			...v,
			error: g.message
		})
	}) });
}
//#endregion
export { l as MantineRadio };
