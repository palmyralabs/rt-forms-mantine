import { getErrorAdornment as e, getFieldLabel as t, useErrorVariant as n } from "./util.js";
import { getDefaultDateTimePattern as r } from "./DateUtils.js";
import { FieldDecorator as i, getFieldHandler as a, useFieldManager as o } from "@palmyralabs/rt-forms";
import { useImperativeHandle as s, useRef as c } from "react";
import { Fragment as l, jsx as u } from "react/jsx-runtime";
import { DateTimePicker as d } from "@mantine/dates";
import f from "dayjs";
//#region src/palmyra/mantine/form/MantineDateTimePicker.tsx
function p(p) {
	let m = typeof p.valueFormat == "string" ? p.valueFormat : void 0, h = m || p.serverPattern || r(), g = p.serverPattern || m || r(), _ = o(p.attribute, p, {
		format: (e) => e && e.isValid && e.isValid() ? e.format(g) : null,
		parse: (e) => {
			if (e) return f(e, g);
		}
	}), { getError: v, getValue: y, setValue: b, mutateOptions: x, refreshError: S } = _, C = v(), w = c(null);
	s(p.ref, () => ({
		...a(_),
		focus() {
			w.current.focus();
		},
		setCurrent() {}
	}), [_]);
	let T = { ..._.getFieldProps() };
	delete T.serverPattern, T.onChange = (e) => {
		if (!p.readOnly) {
			let t = e ? f(e) : null;
			b(t), p.onChange && p.onChange(t);
		}
	}, T.onBlur = (e) => {
		p.onBlur && p.onBlur(e);
	};
	let E = y(), D = E ? E.isValid ? E.isValid() ? E.toDate() : null : E : null, O = n(p), k = e(O, C, T.rightSection);
	return /* @__PURE__ */ u(l, { children: !x.visible && /* @__PURE__ */ u(i, {
		label: t(p),
		customContainerClass: p.customContainerClass,
		colspan: p.colspan,
		customFieldClass: p.customFieldClass,
		customLabelClass: p.customLabelClass,
		children: /* @__PURE__ */ u(d, {
			...T,
			value: D,
			valueFormat: h,
			error: k.error,
			rightSection: k.rightSection
		})
	}) });
}
//#endregion
export { p as MantineDateTimePicker };
