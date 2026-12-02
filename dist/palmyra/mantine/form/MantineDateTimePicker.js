import { getFieldLabel as e } from "./util.js";
import { getDefaultDateTimePattern as t } from "./DateUtils.js";
import { FieldDecorator as n, getFieldHandler as r, useFieldManager as i } from "@palmyralabs/rt-forms";
import { useImperativeHandle as a, useRef as o } from "react";
import { Fragment as s, jsx as c } from "react/jsx-runtime";
import { DateTimePicker as l } from "@mantine/dates";
import u from "dayjs";
//#region src/palmyra/mantine/form/MantineDateTimePicker.tsx
function d(d) {
	let f = typeof d.valueFormat == "string" ? d.valueFormat : void 0, p = f || d.serverPattern || t(), m = d.serverPattern || f || t(), h = i(d.attribute, d, {
		format: (e) => e && e.isValid && e.isValid() ? e.format(m) : null,
		parse: (e) => {
			if (e) return u(e, m);
		}
	}), { getError: g, getValue: _, setValue: v, mutateOptions: y, refreshError: b } = h, x = g(), S = o(null);
	a(d.ref, () => ({
		...r(h),
		focus() {
			S.current.focus();
		},
		setCurrent() {}
	}), [h]);
	let C = { ...h.getFieldProps() };
	delete C.serverPattern, C.onChange = (e) => {
		if (!d.readOnly) {
			let t = e ? u(e) : null;
			v(t), d.onChange && d.onChange(t);
		}
	}, C.onBlur = (e) => {
		d.onBlur && d.onBlur(e);
	};
	let w = _(), T = w ? w.isValid ? w.isValid() ? w.toDate() : null : w : null;
	return /* @__PURE__ */ c(s, { children: !y.visible && /* @__PURE__ */ c(n, {
		label: e(d),
		customContainerClass: d.customContainerClass,
		colspan: d.colspan,
		customFieldClass: d.customFieldClass,
		customLabelClass: d.customLabelClass,
		children: /* @__PURE__ */ c(l, {
			...C,
			value: T,
			valueFormat: p,
			error: x.message
		})
	}) });
}
//#endregion
export { d as MantineDateTimePicker };
