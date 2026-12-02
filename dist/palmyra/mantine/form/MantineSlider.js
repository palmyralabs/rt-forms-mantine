import { getFieldLabel as e } from "./util.js";
import { Slider as t } from "@mantine/core";
import { FieldDecorator as n, getFieldHandler as r, useFieldManager as i } from "@palmyralabs/rt-forms";
import { useImperativeHandle as a, useRef as o } from "react";
import { Fragment as s, jsx as c, jsxs as l } from "react/jsx-runtime";
//#region src/palmyra/mantine/form/MantineSlider.tsx
function u(u) {
	let d = i(u.attribute, u), { getError: f, getValue: p, setValue: m, mutateOptions: h, refreshError: g } = d, _ = f(), v = u.label || "", y = u.min || 0, b = u.max || 100, x = o(null);
	a(u.ref, () => ({
		...r(d),
		focus() {
			x.current.focus();
		},
		getOptions() {},
		setOptions(e) {}
	}), [d]);
	var S = d.getFieldProps();
	S.onChange = (e) => {
		u.readOnly || (m(e), u.onChange && u.onChange(e));
	};
	var C = p();
	return S.onBlur = (e) => {
		u.onBlur && u.onBlur(e);
	}, /* @__PURE__ */ c(s, { children: !h.visible && /* @__PURE__ */ c(n, {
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
			children: [v, /* @__PURE__ */ c(t, {
				...S,
				ref: x,
				defaultValue: u.defaultValue,
				value: C,
				label: u.labelName,
				min: y,
				max: b,
				size: u.size,
				error: _.message
			})]
		})
	}) });
}
//#endregion
export { u as MantineSlider };
