import { getFieldLabel as e } from "../util.js";
import { getDefaultDatePattern as t } from "../DateUtils.js";
import { getVariantClassName as n } from "./variantClassName.js";
import { CopyableValue as r } from "./CopyableValue.js";
import '../../../../assets/TextView.css';/* empty css                          */
import { FieldDecorator as i, getFieldHandler as a, useFieldManager as o } from "@palmyralabs/rt-forms";
import { useImperativeHandle as s, useRef as c } from "react";
import { Fragment as l, jsx as u, jsxs as d } from "react/jsx-runtime";
import f from "dayjs";
//#region src/palmyra/mantine/form/view/MantineDateView.tsx
function p(p) {
	let m = o(p.attribute, p), { getValue: h, mutateOptions: g } = m, _ = h(), v = p.textAlign || "left", y = p.variant || "standard", b = p.serverPattern || t(), x = p.displayPattern || p.serverPattern || t(), S = c(null);
	s(p.ref, () => ({
		...a(m),
		focus() {
			S.current.focus();
		},
		setCurrent() {}
	}), [m]);
	let C = (e) => {
		if (e == null || e == null || e == "") return null;
		let t = f(e, b);
		if (t.isValid()) return t;
	}, w = (e) => {
		if (!e) return "";
		if (e) {
			let t = C(e);
			return t == null ? (console.error("Invalid date provided:", e), "") : t.format(x);
		}
	};
	var { datePattern: T, serverPattern: E, textAlign: D, displayPattern: O, ...k } = m.getFieldProps();
	return /* @__PURE__ */ u(l, { children: !g.visible && /* @__PURE__ */ u(i, {
		label: e(p),
		customContainerClass: p.customContainerClass,
		colspan: p.colspan,
		customFieldClass: p.customFieldClass,
		customLabelClass: p.customLabelClass,
		children: p.label ? /* @__PURE__ */ d("div", {
			...k,
			className: "text-view-field-container",
			children: [/* @__PURE__ */ u("div", {
				className: "text-view-label",
				children: p.label
			}), /* @__PURE__ */ u("div", {
				className: n(y, p.label),
				children: /* @__PURE__ */ u(r, {
					copyable: p.copyable,
					value: w(_),
					children: w(_) || "--"
				})
			})]
		}) : /* @__PURE__ */ u("div", {
			...k,
			style: { textAlign: v },
			children: /* @__PURE__ */ u("div", {
				className: n(y, p.title),
				children: /* @__PURE__ */ u(r, {
					copyable: p.copyable,
					value: w(_),
					children: w(_) || "--"
				})
			})
		})
	}) });
}
//#endregion
export { p as MantineDateView };
