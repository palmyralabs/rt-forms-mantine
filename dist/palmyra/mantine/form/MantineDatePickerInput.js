import { getFieldLabel as e } from "./util.js";
import { t } from "../../../chunks/fa.js";
import { DateUtils as n, getDefaultDatePattern as r } from "./DateUtils.js";
import { FieldDecorator as i, getFieldHandler as a, useFieldManager as o } from "@palmyralabs/rt-forms";
import { useImperativeHandle as s, useRef as c } from "react";
import { Fragment as l, jsx as u } from "react/jsx-runtime";
import { DatePickerInput as d } from "@mantine/dates";
import f from "dayjs";
//#region src/palmyra/mantine/form/MantineDatePickerInput.tsx
function p(p) {
	let m = p.valueFormat || r(), h = p.type, { parse: g, format: _, revert: v } = n(p), y = o(p.attribute, p, {
		format: _,
		parse: g
	}), { getError: b, getValue: x, setValue: S, mutateOptions: C, refreshError: w } = y, T = b(), E = x(), D = c(null);
	s(p.ref, () => ({
		...a(y),
		focus() {
			D.current.focus();
		},
		setCurrent() {}
	}), [y]);
	var { serverPattern: O, ...k } = y.getFieldProps();
	k.onChange = (e) => {
		p.readOnly || (S(h == "range" ? e ? [f(e[0]), f(e[1])] : void 0 : e ? f(e) : void 0), p.onChange && p.onChange(e));
	}, k.onBlur = (e) => {
		p.onBlur && p.onBlur(e);
	};
	let A = v(E), j = p.rightSection ? p.rightSection : /* @__PURE__ */ u(t, {});
	return /* @__PURE__ */ u(l, { children: !C.visible && /* @__PURE__ */ u(i, {
		label: e(p),
		customContainerClass: p.customContainerClass,
		colspan: p.colspan,
		customFieldClass: p.customFieldClass,
		customLabelClass: p.customLabelClass,
		children: /* @__PURE__ */ u(d, {
			...k,
			value: A,
			type: p.type,
			valueFormat: m,
			error: T.message,
			label: p.label,
			rightSection: j
		})
	}) });
}
//#endregion
export { p as MantineDatePickerInput };
