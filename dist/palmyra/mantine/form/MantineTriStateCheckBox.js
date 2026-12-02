import { getFieldLabel as e } from "./util.js";
import { t } from "../../../chunks/TriStateCheckBox.js";
import { FieldDecorator as n, getFieldHandler as r, useFieldManager as i } from "@palmyralabs/rt-forms";
import { useImperativeHandle as a, useRef as o } from "react";
import { Fragment as s, jsx as c } from "react/jsx-runtime";
//#region src/palmyra/mantine/form/MantineTriStateCheckBox.tsx
function l(l) {
	let u = i(l.attribute, l), { getError: d, getValue: f, setValue: p, mutateOptions: m, refreshError: h } = u, g = f() ? f() : void 0, _ = o(null), v = d();
	a(l.ref, () => ({
		...r(u),
		focus() {
			_.current.checked = !0, _.current.focus();
		},
		setOptions(e) {},
		getOptions() {}
	}), [u]);
	var y = u.getFieldProps();
	return y.onChange = (e) => {
		l.readOnly || (p(e), l.onChange && l.onChange(e.currentTarget.checked));
	}, y.onBlur = (e) => {
		l.onBlur && l.onBlur(e);
	}, /* @__PURE__ */ c(s, { children: !m.visible && /* @__PURE__ */ c(n, {
		label: e(l),
		customContainerClass: l.customContainerClass,
		colspan: l.colspan,
		customFieldClass: l.customFieldClass,
		customLabelClass: l.customLabelClass,
		children: /* @__PURE__ */ c(t, {
			value: g,
			error: v.message,
			...l
		})
	}) });
}
//#endregion
export { l as MantineTriStateCheckBox };
