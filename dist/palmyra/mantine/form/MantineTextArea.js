import { getErrorAdornment as e, getFieldLabel as t, getLabelNode as n, useErrorVariant as r } from "./util.js";
import { Text as i, Textarea as a } from "@mantine/core";
import { FieldDecorator as o, getFieldHandler as s, useFieldManager as c } from "@palmyralabs/rt-forms";
import { useImperativeHandle as l, useRef as u } from "react";
import { Fragment as d, jsx as f, jsxs as p } from "react/jsx-runtime";
import '../../../assets/MantineTextArea.css';//#region src/palmyra/mantine/form/MantineTextArea.tsx
function m(m) {
	let h = c(m.attribute, m), { getError: g, getValue: _, setValue: v, mutateOptions: y, refreshError: b } = h, x = g(), S = u(null), C = m.variant || "default";
	l(m.ref, () => ({
		...s(h),
		focus() {
			S.current.focus();
		}
	}), [h]);
	var w = h.getFieldProps();
	w.onChange = (e) => {
		m.readOnly || (v(e.target.value), m.onChange && m.onChange(e));
	}, w.onBlur = (e) => {
		m.onBlur && m.onBlur(e);
	}, delete w.labelInfo, delete w.showCount;
	let T = _(), E = (T == null ? "" : String(T)).length, D = m.autosize == null || m.autosize, O = r(m), k = e(O, x, w.rightSection);
	return /* @__PURE__ */ f(d, { children: !y.visible && /* @__PURE__ */ f(o, {
		label: t(m),
		customContainerClass: m.customContainerClass,
		colspan: m.colspan,
		customFieldClass: m.customFieldClass,
		customLabelClass: m.customLabelClass,
		children: /* @__PURE__ */ p("div", {
			className: "py-textarea-wrap" + (m.showCount ? " py-textarea-has-count" : ""),
			children: [/* @__PURE__ */ f(a, {
				variant: C,
				ref: S,
				defaultValue: m.defaultValue,
				autosize: D,
				minRows: m.minRows == null ? 2 : m.minRows,
				maxRows: m.maxRows,
				maxLength: m.maxLength,
				...w,
				label: n(m),
				description: m.description,
				value: T,
				error: k.error,
				rightSection: k.rightSection
			}), m.showCount && /* @__PURE__ */ p(i, {
				size: "xs",
				c: "dimmed",
				className: "py-textarea-count",
				children: [E, m.maxLength ? ` / ${m.maxLength}` : ""]
			})]
		})
	}) });
}
//#endregion
export { m as MantineTextArea };
