import { getFieldLabel as e, getLabelNode as t } from "./util.js";
import { Text as n, Textarea as r } from "@mantine/core";
import { FieldDecorator as i, getFieldHandler as a, useFieldManager as o } from "@palmyralabs/rt-forms";
import { useImperativeHandle as s, useRef as c } from "react";
import { Fragment as l, jsx as u, jsxs as d } from "react/jsx-runtime";
import '../../../assets/MantineTextArea.css';//#region src/palmyra/mantine/form/MantineTextArea.tsx
function f(f) {
	let p = o(f.attribute, f), { getError: m, getValue: h, setValue: g, mutateOptions: _, refreshError: v } = p, y = m(), b = c(null), x = f.variant || "default";
	s(f.ref, () => ({
		...a(p),
		focus() {
			b.current.focus();
		}
	}), [p]);
	var S = p.getFieldProps();
	S.onChange = (e) => {
		f.readOnly || (g(e.target.value), f.onChange && f.onChange(e));
	}, S.onBlur = (e) => {
		f.onBlur && f.onBlur(e);
	}, delete S.labelInfo, delete S.showCount;
	let C = h(), w = (C == null ? "" : String(C)).length, T = f.autosize == null || f.autosize;
	return /* @__PURE__ */ u(l, { children: !_.visible && /* @__PURE__ */ u(i, {
		label: e(f),
		customContainerClass: f.customContainerClass,
		colspan: f.colspan,
		customFieldClass: f.customFieldClass,
		customLabelClass: f.customLabelClass,
		children: /* @__PURE__ */ d("div", {
			className: "py-textarea-wrap" + (f.showCount ? " py-textarea-has-count" : ""),
			children: [/* @__PURE__ */ u(r, {
				variant: x,
				ref: b,
				defaultValue: f.defaultValue,
				autosize: T,
				minRows: f.minRows == null ? 2 : f.minRows,
				maxRows: f.maxRows,
				maxLength: f.maxLength,
				...S,
				label: t(f),
				description: f.description,
				value: C,
				error: y.message
			}), f.showCount && /* @__PURE__ */ d(n, {
				size: "xs",
				c: "dimmed",
				className: "py-textarea-count",
				children: [w, f.maxLength ? ` / ${f.maxLength}` : ""]
			})]
		})
	}) });
}
//#endregion
export { f as MantineTextArea };
