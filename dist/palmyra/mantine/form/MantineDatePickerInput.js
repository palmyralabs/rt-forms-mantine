import { getErrorAdornment as e, getFieldLabel as t, useErrorVariant as n } from "./util.js";
import { t as r } from "../../../chunks/fa.js";
import { DateUtils as i, getDefaultDatePattern as a } from "./DateUtils.js";
import { FieldDecorator as o, getFieldHandler as s, useFieldManager as c } from "@palmyralabs/rt-forms";
import { useImperativeHandle as l, useRef as u } from "react";
import { Fragment as d, jsx as f } from "react/jsx-runtime";
import { DatePickerInput as p } from "@mantine/dates";
import m from "dayjs";
//#region src/palmyra/mantine/form/MantineDatePickerInput.tsx
function h(h) {
	let g = h.valueFormat || a(), _ = h.type, { parse: v, format: y, revert: b } = i(h), x = c(h.attribute, h, {
		format: y,
		parse: v
	}), { getError: S, getValue: C, setValue: w, mutateOptions: T, refreshError: E } = x, D = S(), O = C(), k = u(null);
	l(h.ref, () => ({
		...s(x),
		focus() {
			k.current.focus();
		},
		setCurrent() {}
	}), [x]);
	var { serverPattern: A, ...j } = x.getFieldProps();
	j.onChange = (e) => {
		h.readOnly || (w(_ == "range" ? e ? [m(e[0]), m(e[1])] : void 0 : e ? m(e) : void 0), h.onChange && h.onChange(e));
	}, j.onBlur = (e) => {
		h.onBlur && h.onBlur(e);
	};
	let M = b(O), N = h.rightSection ? h.rightSection : /* @__PURE__ */ f(r, {}), P = n(h), F = e(P, D, N);
	return /* @__PURE__ */ f(d, { children: !T.visible && /* @__PURE__ */ f(o, {
		label: t(h),
		customContainerClass: h.customContainerClass,
		colspan: h.colspan,
		customFieldClass: h.customFieldClass,
		customLabelClass: h.customLabelClass,
		children: /* @__PURE__ */ f(p, {
			...j,
			value: M,
			type: h.type,
			valueFormat: g,
			error: F.error,
			label: h.label,
			rightSection: F.rightSection
		})
	}) });
}
//#endregion
export { h as MantineDatePickerInput };
