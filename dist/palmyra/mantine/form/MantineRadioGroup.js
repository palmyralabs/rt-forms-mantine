import { getFieldLabel as e } from "./util.js";
import { Group as t, Radio as n } from "@mantine/core";
import { FieldDecorator as r, getFieldHandler as i, useFieldManager as a } from "@palmyralabs/rt-forms";
import { useImperativeHandle as o, useRef as s } from "react";
import { Fragment as c, jsx as l } from "react/jsx-runtime";
//#region src/palmyra/mantine/form/MantineRadioGroup.tsx
function u(u) {
	let d = a(u.attribute, u), { getError: f, getValue: p, setValue: m, mutateOptions: h, refreshError: g } = d, _ = f(), v = s(null);
	o(u.ref, () => ({
		...i(d),
		focus() {
			v.current.focus();
		},
		setOptions(e) {},
		getOptions() {}
	}), [d]);
	var y = d.getFieldProps();
	y.onChange = (e) => {
		u.readOnly || (m(e), u.onChange && u.onChange(e));
	}, y.onBlur = (e) => {
		u.onBlur && u.onBlur(e);
	};
	let b = (e) => e == p(), x = (e) => {
		if (e) {
			if (e instanceof Array) return e.map((e, t) => /* @__PURE__ */ l(n, {
				ref: v,
				label: e.label,
				value: e.value,
				error: _.message,
				defaultValue: u.defaultValue,
				checked: b(e.value)
			}, e.label + t));
			if (typeof e == "object") return Object.keys(e).map((t, r) => /* @__PURE__ */ l(n, {
				ref: v,
				label: e[t],
				value: t,
				error: _.message,
				defaultValue: u.defaultValue,
				checked: b(t)
			}, e[t] + r));
		}
		return /* @__PURE__ */ l("div", { children: "No options provided" });
	};
	return /* @__PURE__ */ l(c, { children: !h.visible && /* @__PURE__ */ l(r, {
		label: e(u),
		customContainerClass: u.customContainerClass,
		colspan: u.colspan,
		customFieldClass: u.customFieldClass,
		customLabelClass: u.customLabelClass,
		children: /* @__PURE__ */ l(n.Group, {
			label: u.label,
			value: p().toString(),
			...y,
			description: u.description,
			children: /* @__PURE__ */ l(t, {
				mt: "xs",
				children: x(u.options)
			})
		})
	}) });
}
//#endregion
export { u as MantineRadioGroup };
