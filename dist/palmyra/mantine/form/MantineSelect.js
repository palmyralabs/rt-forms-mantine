import { getFieldLabel as e, keyToString as t } from "./util.js";
import { t as n } from "../../../chunks/io.js";
import { MultiSelect as r, Select as i } from "@mantine/core";
import { FieldDecorator as a, getFieldHandler as o, useFieldManager as s } from "@palmyralabs/rt-forms";
import { useImperativeHandle as c, useRef as l } from "react";
import { Fragment as u, jsx as d } from "react/jsx-runtime";
//#region src/palmyra/mantine/form/MantineSelect.tsx
function f(f) {
	let p = !!f.multiple, m = s(f.attribute, f), { getError: h, getValue: g, setValue: _, mutateOptions: v, refreshError: y } = m, b = h(), x = l(null), S = f.variant || "default";
	var C = g();
	c(f.ref, () => ({
		...o(m),
		focus() {
			x && x.current.focus();
		},
		setOptions(e) {},
		getOptions() {}
	}), [m]);
	var w = m.getFieldProps();
	f.readOnly && (w.inputProps = { readOnly: !0 }), w.onChange = p ? (e) => {
		f.readOnly || (_(e), f.onChange && f.onChange(e));
	} : (e, t) => {
		f.readOnly || (_(t ? t.value : null), f.onChange && f.onChange(e, t));
	}, w.onBlur = (e) => {
		f.onBlur && f.onBlur(e);
	};
	let T = w.options || {}, E = Object.keys(T).map((e, n) => ({
		label: T[e],
		value: t(e)
	}));
	if (p) {
		let t = Array.isArray(C) ? C : C != null && C !== "" ? [C] : [];
		return /* @__PURE__ */ d(u, { children: !v.visible && /* @__PURE__ */ d(a, {
			label: e(f),
			customContainerClass: f.customContainerClass,
			colspan: f.colspan,
			customFieldClass: f.customFieldClass,
			customLabelClass: f.customLabelClass,
			children: /* @__PURE__ */ d(r, {
				data: E,
				value: t,
				...w,
				variant: S,
				error: b.message
			})
		}) });
	}
	let D = C != null && C !== "", O = !!f.clearable && D && !f.readOnly && !f.disabled, k = O ? void 0 : f.rightSection ? f.rightSection : /* @__PURE__ */ d(n, {});
	return /* @__PURE__ */ d(u, { children: !v.visible && /* @__PURE__ */ d(a, {
		label: e(f),
		customContainerClass: f.customContainerClass,
		colspan: f.colspan,
		customFieldClass: f.customFieldClass,
		customLabelClass: f.customLabelClass,
		children: /* @__PURE__ */ d(i, {
			data: E,
			value: t(C),
			...w,
			variant: S,
			error: b.message,
			clearable: O,
			rightSection: k
		})
	}) });
}
//#endregion
export { f as MantineSelect };
