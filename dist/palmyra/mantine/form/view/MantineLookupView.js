import { getFieldLabel as e } from "../util.js";
import { getVariantClassName as t } from "./variantClassName.js";
import { CopyableValue as n } from "./CopyableValue.js";
import '../../../../assets/TextView.css';/* empty css                          */
import { FieldDecorator as r, getFieldHandler as i, useFieldManager as a } from "@palmyralabs/rt-forms";
import { useImperativeHandle as o, useRef as s } from "react";
import { Fragment as c, jsx as l, jsxs as u } from "react/jsx-runtime";
//#region src/palmyra/mantine/form/view/MantineLookupView.tsx
function d(d) {
	let f = a(d.attribute, d), { getValue: p, mutateOptions: m } = f, h = p(), g = d.lookupOptions?.labelAttribute || "name", _ = d.textAlign || "left", v = d.variant || "standard", y = s(null);
	o(d.ref, () => ({
		...i(f),
		focus() {
			y.current.focus();
		}
	}), [f]);
	var { lookupOptions: b, textAlign: x, ...S } = f.getFieldProps();
	return /* @__PURE__ */ l(c, { children: !m.visible && /* @__PURE__ */ l(r, {
		label: e(d),
		customContainerClass: d.customContainerClass,
		colspan: d.colspan,
		customFieldClass: d.customFieldClass,
		customLabelClass: d.customLabelClass,
		children: d.label ? /* @__PURE__ */ u("div", {
			...S,
			className: "text-view-field-container",
			children: [/* @__PURE__ */ l("div", {
				className: "text-view-label",
				children: d.label
			}), /* @__PURE__ */ l("div", {
				className: t(v, d.label),
				children: /* @__PURE__ */ l(n, {
					copyable: d.copyable,
					value: h?.[g],
					children: h?.[g] || "--"
				})
			})]
		}) : /* @__PURE__ */ l("div", {
			...S,
			style: { textAlign: _ },
			children: /* @__PURE__ */ l("div", {
				className: t(v, d.title),
				children: /* @__PURE__ */ l(n, {
					copyable: d.copyable,
					value: h?.[g],
					children: h?.[g] || "--"
				})
			})
		})
	}) });
}
//#endregion
export { d as MantineLookupView };
