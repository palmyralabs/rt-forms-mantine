import { getFieldLabel as e } from "./util.js";
import { RangeSlider as t } from "@mantine/core";
import { FieldDecorator as n, getFieldHandler as r, useFieldManager as i } from "@palmyralabs/rt-forms";
import { useImperativeHandle as a, useRef as o } from "react";
import { Fragment as s, jsx as c, jsxs as l } from "react/jsx-runtime";
//#region src/palmyra/mantine/form/MantineRangeSlider.tsx
function u(u) {
	let d = u.min || 0, f = u.max || 100, p = i(u.attribute, u, {
		format: (e) => e,
		parse: (e) => e || [d, d + 1]
	}), { getError: m, getValue: h, setValue: g, mutateOptions: _, refreshError: v } = p, y = m(), b = u.label || "", x = o(null);
	a(u.ref, () => ({
		...r(p),
		focus() {
			x.current.focus();
		},
		getOptions() {},
		setOptions(e) {}
	}), [p]);
	var S = p.getFieldProps();
	S.onChange = (e) => {
		u.readOnly || (g(e), u.onChange && u.onChange(e));
	}, S.onBlur = (e) => {
		u.onBlur && u.onBlur(e);
	};
	var C = h();
	return /* @__PURE__ */ c(s, { children: !_.visible && /* @__PURE__ */ c(n, {
		label: e(u),
		customContainerClass: u.customContainerClass,
		colspan: u.colspan,
		customFieldClass: u.customFieldClass,
		customLabelClass: u.customLabelClass,
		children: /* @__PURE__ */ l("div", {
			style: {
				width: "100%",
				textAlign: "center"
			},
			children: [b, /* @__PURE__ */ c(t, {
				...S,
				ref: x,
				value: C,
				label: u.labelName,
				min: d,
				max: f,
				size: u.size,
				error: y.message
			})]
		})
	}) });
}
//#endregion
export { u as MantineRangeSlider };
