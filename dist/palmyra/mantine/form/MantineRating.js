import { getFieldLabel as e } from "./util.js";
import { Rating as t } from "@mantine/core";
import { FieldDecorator as n, getFieldHandler as r, useFieldManager as i } from "@palmyralabs/rt-forms";
import { useImperativeHandle as a, useRef as o } from "react";
import { Fragment as s, jsx as c } from "react/jsx-runtime";
//#region src/palmyra/mantine/form/MantineRating.tsx
function l(l) {
	let u = i(l.attribute, l), { getError: d, getValue: f, setValue: p, mutateOptions: m, refreshError: h } = u, g = d(), _ = o(null), v = l.variant || "default", y = l?.autoFocus || !1, b = l?.fractions || 1, x = l?.fullSymbol, S = l?.emptySymbol;
	a(l.ref, () => ({
		...r(u),
		focus() {
			_.current && _.current.focus && _.current.focus();
		},
		getOptions() {},
		setOptions(e) {}
	}), [u]);
	var C = u.getFieldProps();
	return C.onChange = (e, t) => {
		l.readOnly || (p(e), l.onChange && l.onChange(e));
	}, C.onBlur = (e) => {
		l.onBlur && l.onBlur(e);
	}, /* @__PURE__ */ c(s, { children: !m.visible && /* @__PURE__ */ c(n, {
		label: e(l),
		customContainerClass: l.customContainerClass,
		colspan: l.colspan,
		customFieldClass: l.customFieldClass,
		customLabelClass: l.customLabelClass,
		children: /* @__PURE__ */ c(t, {
			variant: v,
			readOnly: l.readOnly,
			ref: _,
			size: l.size,
			fractions: b,
			...C,
			fullSymbol: x,
			emptySymbol: S,
			value: f(),
			error: g.message,
			autoFocus: y
		})
	}) });
}
//#endregion
export { l as MantineRating };
