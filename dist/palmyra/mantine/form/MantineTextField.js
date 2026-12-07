import { getErrorAdornment as e, getFieldLabel as t, getLabelNode as n, useErrorVariant as r } from "./util.js";
import { TextInput as i } from "@mantine/core";
import { FieldDecorator as a, getFieldHandler as o, useFieldManager as s } from "@palmyralabs/rt-forms";
import { useImperativeHandle as c, useRef as l } from "react";
import { Fragment as u, jsx as d } from "react/jsx-runtime";
//#region src/palmyra/mantine/form/MantineTextField.tsx
function f(f) {
	let p = s(f.attribute, f), { getError: m, getValue: h, setValue: g, mutateOptions: _, refreshError: v } = p, y = m(), b = l(null), x = f.variant || "default";
	c(f.ref, () => ({
		...o(p),
		focus() {
			b.current.focus();
		}
	}), [p]);
	var S = p.getFieldProps();
	S.onChange = (e) => {
		f.readOnly || (g(e.target.value), f.onChange && f.onChange(e));
	}, S.onBlur = (e) => {
		f.onBlur && f.onBlur(e);
	}, delete S.labelInfo;
	let C = h(), w = r(f), T = e(w, y, S.rightSection);
	return /* @__PURE__ */ d(u, { children: !_.visible && /* @__PURE__ */ d(a, {
		label: t(f),
		customContainerClass: f.customContainerClass,
		colspan: f.colspan,
		customFieldClass: f.customFieldClass,
		customLabelClass: f.customLabelClass,
		children: /* @__PURE__ */ d(i, {
			variant: x,
			ref: b,
			...S,
			label: n(f),
			description: f.description,
			value: C,
			placeholder: f.placeholder,
			error: T.error,
			rightSection: T.rightSection
		})
	}) });
}
//#endregion
export { f as MantineTextField };
